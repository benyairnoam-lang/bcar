const fs = require("fs");
const path = require("path");
const { Pool } = require("pg");
const { loadAppDefaults } = require("../lib/app-default-data");
const { enrichVehicle, findMatches, normalizeSearchPreferences } = require("../lib/match-engine");

const DB_PROVIDER = resolveProvider();
const SQLITE_DATABASE_PATH = resolveSqliteDatabasePath();
const DATABASE_PATH = DB_PROVIDER === "sqlite" ? SQLITE_DATABASE_PATH : null;
const DATABASE_TARGET = DB_PROVIDER === "sqlite" ? SQLITE_DATABASE_PATH : redactDatabaseUrl(process.env.DATABASE_URL);

let sqliteDb = null;
let pgPool = null;
let DatabaseSync = null;
let initPromise = null;
let memoryState = null;

function resolveProvider() {
  const rawProvider = String(process.env.DB_PROVIDER || "").trim().toLowerCase();
  if (rawProvider === "postgres" || rawProvider === "postgresql") {
    return "postgres";
  }
  if (rawProvider === "sqlite") {
    return "sqlite";
  }

  return process.env.DATABASE_URL ? "postgres" : "sqlite";
}

function resolveSqliteDatabasePath() {
  if (process.env.DATABASE_PATH) {
    return path.resolve(process.cwd(), process.env.DATABASE_PATH);
  }

  return path.join(__dirname, "bcar.sqlite");
}

function redactDatabaseUrl(connectionString) {
  const raw = String(connectionString || "").trim();
  if (!raw) {
    return "postgres (DATABASE_URL)";
  }

  try {
    const parsed = new URL(raw);
    const databaseName = parsed.pathname.replace(/^\//, "") || "postgres";
    const port = parsed.port || "5432";
    return `${parsed.protocol}//${parsed.hostname}:${port}/${databaseName}`;
  } catch (error) {
    return "postgres (DATABASE_URL)";
  }
}

function resolvePgSsl() {
  const sslEnv = String(process.env.PGSSL || "").trim().toLowerCase();
  if (sslEnv === "disable" || sslEnv === "false") {
    return false;
  }
  if (sslEnv === "require" || sslEnv === "true") {
    return { rejectUnauthorized: false };
  }

  const connectionString = String(process.env.DATABASE_URL || "").trim();
  if (!connectionString) {
    return false;
  }

  try {
    const host = new URL(connectionString).hostname;
    const isLocalHost = host === "localhost" || host === "127.0.0.1";
    return isLocalHost ? false : { rejectUnauthorized: false };
  } catch (error) {
    return false;
  }
}

async function initDatabase() {
  if (initPromise) {
    return initPromise;
  }

  initPromise = DB_PROVIDER === "postgres" ? initPostgres() : Promise.resolve(initSqlite());
  return initPromise;
}

function initSqlite() {
  if (!DatabaseSync) {
    try {
      ({ DatabaseSync } = require("node:sqlite"));
    } catch (error) {
      initializeMemoryState();
      console.warn("node:sqlite is not available in this Node.js version. Using in-memory data for this session.");
      return;
    }
  }

  fs.mkdirSync(path.dirname(SQLITE_DATABASE_PATH), { recursive: true });

  sqliteDb = new DatabaseSync(SQLITE_DATABASE_PATH);
  sqliteDb.exec("PRAGMA journal_mode = WAL;");
  sqliteDb.exec("PRAGMA foreign_keys = ON;");

  initializeSchemaSqlite();
  seedIfEmptySqlite();
}

function initializeMemoryState() {
  if (memoryState) {
    return;
  }

  const { defaultVehicles, defaultDealers, defaultDealerReviews } = loadAppDefaults();
  memoryState = {
    vehicles: defaultVehicles.map((vehicle) => enrichVehicle(vehicle)),
    dealers: defaultDealers.map((dealer) => ({ ...dealer })),
    dealerReviews: defaultDealerReviews.map((review) => ({ ...review })),
    agentAccounts: [],
    systemMessages: [],
    systemLeads: [],
    enterpriseLeads: [],
  };
}

async function initPostgres() {
  const connectionString = String(process.env.DATABASE_URL || "").trim();
  if (!connectionString) {
    throw new Error("DATABASE_URL is required when DB_PROVIDER=postgres.");
  }

  pgPool = new Pool({
    connectionString,
    ssl: resolvePgSsl(),
  });

  await pgPool.query("SELECT 1");
  await initializeSchemaPostgres();
  await seedIfEmptyPostgres();
}

function initializeSchemaSqlite() {
  sqliteDb.exec(`
    CREATE TABLE IF NOT EXISTS dealers (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      area TEXT NOT NULL,
      city TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS vehicles (
      id INTEGER PRIMARY KEY,
      dealer_id INTEGER NOT NULL,
      make TEXT NOT NULL,
      model TEXT NOT NULL,
      year INTEGER NOT NULL,
      price INTEGER NOT NULL,
      size TEXT NOT NULL,
      use_case_json TEXT NOT NULL,
      powertrain TEXT NOT NULL,
      priority_json TEXT NOT NULL,
      region TEXT NOT NULL,
      blurb TEXT NOT NULL,
      transmission TEXT NOT NULL,
      images_json TEXT NOT NULL DEFAULT '[]',
      vehicle_style TEXT NOT NULL,
      monthly_maintenance_estimate INTEGER NOT NULL,
      maintenance_level TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (dealer_id) REFERENCES dealers(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS dealer_reviews (
      id INTEGER PRIMARY KEY,
      dealer_id INTEGER NOT NULL,
      buyer_name TEXT NOT NULL,
      rating INTEGER NOT NULL,
      text TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (dealer_id) REFERENCES dealers(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS agent_accounts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      dealer_id INTEGER NOT NULL,
      dealer_name TEXT NOT NULL,
      contact_name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      phone TEXT NOT NULL,
      city TEXT NOT NULL,
      area TEXT NOT NULL,
      plan TEXT NOT NULL,
      account_type TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS system_messages (
      id INTEGER PRIMARY KEY,
      dealer_id INTEGER NOT NULL,
      vehicle_id INTEGER,
      sender_name TEXT NOT NULL,
      subject TEXT NOT NULL,
      body TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS system_leads (
      id INTEGER PRIMARY KEY,
      dealer_id INTEGER NOT NULL,
      buyer_name TEXT NOT NULL,
      vehicle_name TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS enterprise_leads (
      id INTEGER PRIMARY KEY,
      company_name TEXT NOT NULL,
      contact_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      stock_size TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);
}

async function initializeSchemaPostgres() {
  await pgPool.query(`
    CREATE TABLE IF NOT EXISTS dealers (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      area TEXT NOT NULL,
      city TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS vehicles (
      id INTEGER PRIMARY KEY,
      dealer_id INTEGER NOT NULL REFERENCES dealers(id) ON DELETE CASCADE,
      make TEXT NOT NULL,
      model TEXT NOT NULL,
      year INTEGER NOT NULL,
      price INTEGER NOT NULL,
      size TEXT NOT NULL,
      use_case_json JSONB NOT NULL,
      powertrain TEXT NOT NULL,
      priority_json JSONB NOT NULL,
      region TEXT NOT NULL,
      blurb TEXT NOT NULL,
      transmission TEXT NOT NULL,
      images_json JSONB NOT NULL DEFAULT '[]'::jsonb,
      vehicle_style TEXT NOT NULL,
      monthly_maintenance_estimate INTEGER NOT NULL,
      maintenance_level TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS dealer_reviews (
      id BIGINT PRIMARY KEY,
      dealer_id INTEGER NOT NULL REFERENCES dealers(id) ON DELETE CASCADE,
      buyer_name TEXT NOT NULL,
      rating INTEGER NOT NULL,
      text TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL
    );

    CREATE TABLE IF NOT EXISTS agent_accounts (
      id BIGSERIAL PRIMARY KEY,
      dealer_id INTEGER NOT NULL,
      dealer_name TEXT NOT NULL,
      contact_name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      phone TEXT NOT NULL,
      city TEXT NOT NULL,
      area TEXT NOT NULL,
      plan TEXT NOT NULL,
      account_type TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS system_messages (
      id BIGINT PRIMARY KEY,
      dealer_id INTEGER NOT NULL,
      vehicle_id BIGINT,
      sender_name TEXT NOT NULL,
      subject TEXT NOT NULL,
      body TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL
    );

    CREATE TABLE IF NOT EXISTS system_leads (
      id BIGINT PRIMARY KEY,
      dealer_id INTEGER NOT NULL,
      buyer_name TEXT NOT NULL,
      vehicle_name TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL
    );

    CREATE TABLE IF NOT EXISTS enterprise_leads (
      id BIGINT PRIMARY KEY,
      company_name TEXT NOT NULL,
      contact_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      stock_size TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_vehicles_price ON vehicles(price);
    CREATE INDEX IF NOT EXISTS idx_vehicles_dealer_id ON vehicles(dealer_id);
    CREATE INDEX IF NOT EXISTS idx_vehicles_region ON vehicles(region);
    CREATE INDEX IF NOT EXISTS idx_vehicles_powertrain ON vehicles(powertrain);
  `);
}

function seedIfEmptySqlite() {
  const hasVehicles = Number(sqliteDb.prepare("SELECT COUNT(*) AS count FROM vehicles").get().count) > 0;
  const hasDealers = Number(sqliteDb.prepare("SELECT COUNT(*) AS count FROM dealers").get().count) > 0;
  const hasReviews = Number(sqliteDb.prepare("SELECT COUNT(*) AS count FROM dealer_reviews").get().count) > 0;

  if (hasVehicles || hasDealers || hasReviews) {
    return;
  }

  const { defaultVehicles, defaultDealers, defaultDealerReviews } = loadAppDefaults();
  replaceCollectionSqlite("dealers", defaultDealers);
  replaceCollectionSqlite("vehicles", defaultVehicles);
  replaceCollectionSqlite("dealerReviews", defaultDealerReviews);
}

async function seedIfEmptyPostgres() {
  const vehiclesCount = Number((await pgPool.query("SELECT COUNT(*)::int AS count FROM vehicles")).rows[0].count || 0);
  const dealersCount = Number((await pgPool.query("SELECT COUNT(*)::int AS count FROM dealers")).rows[0].count || 0);
  const reviewsCount = Number((await pgPool.query("SELECT COUNT(*)::int AS count FROM dealer_reviews")).rows[0].count || 0);

  if (vehiclesCount || dealersCount || reviewsCount) {
    return;
  }

  const sqliteMigrationPath = path.resolve(process.cwd(), process.env.SQLITE_MIGRATION_PATH || SQLITE_DATABASE_PATH);
  const sqliteSnapshot = readSnapshotFromSqliteFile(sqliteMigrationPath);
  if (sqliteSnapshot && sqliteSnapshot.vehicles.length && sqliteSnapshot.dealers.length) {
    await replaceCollectionPostgres("dealers", sqliteSnapshot.dealers);
    await replaceCollectionPostgres("vehicles", sqliteSnapshot.vehicles);
    await replaceCollectionPostgres("dealerReviews", sqliteSnapshot.dealerReviews);
    await replaceCollectionPostgres("agentAccounts", sqliteSnapshot.agentAccounts);
    await replaceCollectionPostgres("systemMessages", sqliteSnapshot.systemMessages);
    await replaceCollectionPostgres("systemLeads", sqliteSnapshot.systemLeads);
    await replaceCollectionPostgres("enterpriseLeads", sqliteSnapshot.enterpriseLeads);
    return;
  }

  const { defaultVehicles, defaultDealers, defaultDealerReviews } = loadAppDefaults();
  await replaceCollectionPostgres("dealers", defaultDealers);
  await replaceCollectionPostgres("vehicles", defaultVehicles);
  await replaceCollectionPostgres("dealerReviews", defaultDealerReviews);
}

async function getBootstrapState() {
  await initDatabase();

  return {
    vehicles: await listVehicles(),
    dealers: await listDealers(),
    dealerReviews: await listDealerReviews(),
    agentAccounts: await listAgentAccounts(),
    systemMessages: await listSystemMessages(),
    systemLeads: await listSystemLeads(),
    enterpriseLeads: await listEnterpriseLeads(),
  };
}

async function listVehicles() {
  if (memoryState) {
    return memoryState.vehicles.map((vehicle) => ({ ...vehicle }));
  }

  if (DB_PROVIDER === "sqlite") {
    const rows = sqliteDb
      .prepare(`
        SELECT
          id,
          dealer_id AS dealerId,
          make,
          model,
          year,
          price,
          size,
          use_case_json AS useCaseJson,
          powertrain,
          priority_json AS priorityJson,
          region,
          blurb,
          transmission,
          images_json AS imagesJson,
          vehicle_style AS vehicleStyle,
          monthly_maintenance_estimate AS monthlyMaintenanceEstimate,
          maintenance_level AS maintenanceLevel,
          created_at AS createdAt
        FROM vehicles
        ORDER BY id ASC
      `)
      .all();

    return rows.map(normalizeVehicleRow);
  }

  const result = await pgPool.query(`
    SELECT
      id,
      dealer_id AS "dealerId",
      make,
      model,
      year,
      price,
      size,
      use_case_json AS "useCaseJson",
      powertrain,
      priority_json AS "priorityJson",
      region,
      blurb,
      transmission,
      images_json AS "imagesJson",
      vehicle_style AS "vehicleStyle",
      monthly_maintenance_estimate AS "monthlyMaintenanceEstimate",
      maintenance_level AS "maintenanceLevel",
      created_at AS "createdAt"
    FROM vehicles
    ORDER BY id ASC
  `);
  return result.rows.map(normalizeVehicleRow);
}

async function listDealers() {
  if (memoryState) {
    return memoryState.dealers.map((dealer) => ({ ...dealer }));
  }

  if (DB_PROVIDER === "sqlite") {
    return sqliteDb.prepare("SELECT id, name, phone, area, city FROM dealers ORDER BY id ASC").all();
  }

  const result = await pgPool.query("SELECT id, name, phone, area, city FROM dealers ORDER BY id ASC");
  return result.rows;
}

async function listDealerReviews() {
  if (memoryState) {
    return memoryState.dealerReviews.map((review) => ({ ...review }));
  }

  if (DB_PROVIDER === "sqlite") {
    return sqliteDb
      .prepare(`
        SELECT
          id,
          dealer_id AS dealerId,
          buyer_name AS buyerName,
          rating,
          text,
          created_at AS createdAt
        FROM dealer_reviews
        ORDER BY datetime(created_at) DESC, id DESC
      `)
      .all();
  }

  const result = await pgPool.query(`
    SELECT
      id,
      dealer_id AS "dealerId",
      buyer_name AS "buyerName",
      rating,
      text,
      created_at AS "createdAt"
    FROM dealer_reviews
    ORDER BY created_at DESC, id DESC
  `);
  return result.rows;
}

async function listAgentAccounts() {
  if (memoryState) {
    return memoryState.agentAccounts.map((account) => ({ ...account }));
  }

  if (DB_PROVIDER === "sqlite") {
    return sqliteDb
      .prepare(`
        SELECT
          dealer_id AS dealerId,
          dealer_name AS dealerName,
          contact_name AS contactName,
          email,
          phone,
          city,
          area,
          plan,
          account_type AS accountType,
          created_at AS createdAt
        FROM agent_accounts
        ORDER BY id ASC
      `)
      .all();
  }

  const result = await pgPool.query(`
    SELECT
      dealer_id AS "dealerId",
      dealer_name AS "dealerName",
      contact_name AS "contactName",
      email,
      phone,
      city,
      area,
      plan,
      account_type AS "accountType",
      created_at AS "createdAt"
    FROM agent_accounts
    ORDER BY id ASC
  `);
  return result.rows;
}

async function listSystemMessages() {
  if (memoryState) {
    return memoryState.systemMessages.map((message) => ({ ...message }));
  }

  if (DB_PROVIDER === "sqlite") {
    return sqliteDb
      .prepare(`
        SELECT
          id,
          dealer_id AS dealerId,
          vehicle_id AS vehicleId,
          sender_name AS "from",
          subject,
          body,
          created_at AS createdAt
        FROM system_messages
        ORDER BY datetime(created_at) DESC, id DESC
      `)
      .all();
  }

  const result = await pgPool.query(`
    SELECT
      id,
      dealer_id AS "dealerId",
      vehicle_id AS "vehicleId",
      sender_name AS "from",
      subject,
      body,
      created_at AS "createdAt"
    FROM system_messages
    ORDER BY created_at DESC, id DESC
  `);
  return result.rows;
}

async function listSystemLeads() {
  if (memoryState) {
    return memoryState.systemLeads.map((lead) => ({ ...lead }));
  }

  if (DB_PROVIDER === "sqlite") {
    return sqliteDb
      .prepare(`
        SELECT
          id,
          dealer_id AS dealerId,
          buyer_name AS buyerName,
          vehicle_name AS vehicleName,
          created_at AS createdAt
        FROM system_leads
        ORDER BY datetime(created_at) DESC, id DESC
      `)
      .all();
  }

  const result = await pgPool.query(`
    SELECT
      id,
      dealer_id AS "dealerId",
      buyer_name AS "buyerName",
      vehicle_name AS "vehicleName",
      created_at AS "createdAt"
    FROM system_leads
    ORDER BY created_at DESC, id DESC
  `);
  return result.rows;
}

async function listEnterpriseLeads() {
  if (memoryState) {
    return memoryState.enterpriseLeads.map((lead) => ({ ...lead }));
  }

  if (DB_PROVIDER === "sqlite") {
    return sqliteDb
      .prepare(`
        SELECT
          id,
          company_name AS companyName,
          contact_name AS contactName,
          phone,
          email,
          stock_size AS stockSize,
          message,
          created_at AS createdAt
        FROM enterprise_leads
        ORDER BY datetime(created_at) DESC, id DESC
      `)
      .all();
  }

  const result = await pgPool.query(`
    SELECT
      id,
      company_name AS "companyName",
      contact_name AS "contactName",
      phone,
      email,
      stock_size AS "stockSize",
      message,
      created_at AS "createdAt"
    FROM enterprise_leads
    ORDER BY created_at DESC, id DESC
  `);
  return result.rows;
}

async function replaceCollection(collectionName, records) {
  await initDatabase();

  if (!Array.isArray(records)) {
    throw new Error("Collection payload must be an array.");
  }

  if (memoryState) {
    replaceCollectionMemory(collectionName, records);
    return;
  }

  if (DB_PROVIDER === "sqlite") {
    replaceCollectionSqlite(collectionName, records);
    return;
  }

  await replaceCollectionPostgres(collectionName, records);
}

function replaceCollectionMemory(collectionName, records) {
  const normalizers = {
    vehicles: (record) => enrichVehicle(record),
    dealers: (record) => ({ ...record }),
    dealerReviews: (record) => ({ ...record }),
    agentAccounts: (record) => ({ ...record }),
    systemMessages: (record) => ({ ...record }),
    systemLeads: (record) => ({ ...record }),
    enterpriseLeads: (record) => ({ ...record }),
  };

  const normalize = normalizers[collectionName];
  if (!normalize) {
    throw new Error(`Unsupported collection: ${collectionName}`);
  }

  memoryState[collectionName] = records.map(normalize);
}

function replaceCollectionSqlite(collectionName, records) {
  const handlers = {
    vehicles: replaceVehiclesSqlite,
    dealers: replaceDealersSqlite,
    dealerReviews: replaceDealerReviewsSqlite,
    agentAccounts: replaceAgentAccountsSqlite,
    systemMessages: replaceSystemMessagesSqlite,
    systemLeads: replaceSystemLeadsSqlite,
    enterpriseLeads: replaceEnterpriseLeadsSqlite,
  };

  const handler = handlers[collectionName];
  if (!handler) {
    throw new Error(`Unsupported collection: ${collectionName}`);
  }

  handler(records);
}

async function replaceCollectionPostgres(collectionName, records) {
  const handlers = {
    vehicles: replaceVehiclesPostgres,
    dealers: replaceDealersPostgres,
    dealerReviews: replaceDealerReviewsPostgres,
    agentAccounts: replaceAgentAccountsPostgres,
    systemMessages: replaceSystemMessagesPostgres,
    systemLeads: replaceSystemLeadsPostgres,
    enterpriseLeads: replaceEnterpriseLeadsPostgres,
  };

  const handler = handlers[collectionName];
  if (!handler) {
    throw new Error(`Unsupported collection: ${collectionName}`);
  }

  await handler(records);
}

function replaceDealersSqlite(records) {
  runInSqliteTransaction(() => {
    const statement = sqliteDb.prepare(`
      INSERT INTO dealers (id, name, phone, area, city)
      VALUES (?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        name = excluded.name,
        phone = excluded.phone,
        area = excluded.area,
        city = excluded.city
    `);

    records.forEach((dealer) => {
      statement.run(Number(dealer.id), String(dealer.name || ""), String(dealer.phone || ""), String(dealer.area || ""), String(dealer.city || ""));
    });
  });
}

function replaceVehiclesSqlite(records) {
  runInSqliteTransaction(() => {
    sqliteDb.exec("DELETE FROM vehicles");
    const statement = sqliteDb.prepare(`
      INSERT INTO vehicles (
        id,
        dealer_id,
        make,
        model,
        year,
        price,
        size,
        use_case_json,
        powertrain,
        priority_json,
        region,
        blurb,
        transmission,
        images_json,
        vehicle_style,
        monthly_maintenance_estimate,
        maintenance_level
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    records.forEach((vehicleRecord) => {
      const vehicle = enrichVehicle(vehicleRecord);
      statement.run(
        Number(vehicle.id),
        Number(vehicle.dealerId),
        String(vehicle.make || ""),
        String(vehicle.model || ""),
        Number(vehicle.year),
        Number(vehicle.price),
        String(vehicle.size || ""),
        JSON.stringify(Array.isArray(vehicle.useCase) ? vehicle.useCase : []),
        String(vehicle.powertrain || ""),
        JSON.stringify(Array.isArray(vehicle.priority) ? vehicle.priority : []),
        String(vehicle.region || ""),
        String(vehicle.blurb || ""),
        String(vehicle.transmission || "automatic"),
        JSON.stringify(Array.isArray(vehicle.images) ? vehicle.images : []),
        String(vehicle.vehicleStyle || "medium"),
        Number(vehicle.monthlyMaintenanceEstimate || 0),
        String(vehicle.maintenanceLevel || "medium")
      );
    });
  });
}

function replaceDealerReviewsSqlite(records) {
  runInSqliteTransaction(() => {
    sqliteDb.exec("DELETE FROM dealer_reviews");
    const statement = sqliteDb.prepare(`
      INSERT INTO dealer_reviews (id, dealer_id, buyer_name, rating, text, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    records.forEach((review) => {
      statement.run(
        Number(review.id),
        Number(review.dealerId),
        String(review.buyerName || ""),
        Number(review.rating || 0),
        String(review.text || ""),
        String(review.createdAt || new Date().toISOString())
      );
    });
  });
}

function replaceAgentAccountsSqlite(records) {
  runInSqliteTransaction(() => {
    sqliteDb.exec("DELETE FROM agent_accounts");
    const statement = sqliteDb.prepare(`
      INSERT INTO agent_accounts (
        dealer_id,
        dealer_name,
        contact_name,
        email,
        phone,
        city,
        area,
        plan,
        account_type,
        created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    records.forEach((account) => {
      statement.run(
        Number(account.dealerId),
        String(account.dealerName || ""),
        String(account.contactName || ""),
        String(account.email || "").toLowerCase(),
        String(account.phone || ""),
        String(account.city || ""),
        String(account.area || ""),
        String(account.plan || "starter"),
        String(account.accountType || "agent"),
        String(account.createdAt || new Date().toISOString())
      );
    });
  });
}

function replaceSystemMessagesSqlite(records) {
  runInSqliteTransaction(() => {
    sqliteDb.exec("DELETE FROM system_messages");
    const statement = sqliteDb.prepare(`
      INSERT INTO system_messages (id, dealer_id, vehicle_id, sender_name, subject, body, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    records.forEach((message) => {
      statement.run(
        Number(message.id),
        Number(message.dealerId),
        message.vehicleId == null ? null : Number(message.vehicleId),
        String(message.from || ""),
        String(message.subject || ""),
        String(message.body || ""),
        String(message.createdAt || new Date().toISOString())
      );
    });
  });
}

function replaceSystemLeadsSqlite(records) {
  runInSqliteTransaction(() => {
    sqliteDb.exec("DELETE FROM system_leads");
    const statement = sqliteDb.prepare(`
      INSERT INTO system_leads (id, dealer_id, buyer_name, vehicle_name, created_at)
      VALUES (?, ?, ?, ?, ?)
    `);

    records.forEach((lead) => {
      statement.run(
        Number(lead.id),
        Number(lead.dealerId),
        String(lead.buyerName || ""),
        String(lead.vehicleName || ""),
        String(lead.createdAt || new Date().toISOString())
      );
    });
  });
}

function replaceEnterpriseLeadsSqlite(records) {
  runInSqliteTransaction(() => {
    sqliteDb.exec("DELETE FROM enterprise_leads");
    const statement = sqliteDb.prepare(`
      INSERT INTO enterprise_leads (id, company_name, contact_name, phone, email, stock_size, message, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    records.forEach((lead) => {
      statement.run(
        Number(lead.id),
        String(lead.companyName || ""),
        String(lead.contactName || ""),
        String(lead.phone || ""),
        String(lead.email || "").toLowerCase(),
        String(lead.stockSize || ""),
        String(lead.message || ""),
        String(lead.createdAt || new Date().toISOString())
      );
    });
  });
}

async function replaceDealersPostgres(records) {
  await runInPostgresTransaction(async (client) => {
    for (const dealer of records) {
      await client.query(
        `
          INSERT INTO dealers (id, name, phone, area, city)
          VALUES ($1, $2, $3, $4, $5)
          ON CONFLICT (id) DO UPDATE
          SET
            name = EXCLUDED.name,
            phone = EXCLUDED.phone,
            area = EXCLUDED.area,
            city = EXCLUDED.city
        `,
        [
          Number(dealer.id),
          String(dealer.name || ""),
          String(dealer.phone || ""),
          String(dealer.area || ""),
          String(dealer.city || ""),
        ]
      );
    }
  });
}

async function replaceVehiclesPostgres(records) {
  await runInPostgresTransaction(async (client) => {
    await client.query("DELETE FROM vehicles");

    for (const vehicleRecord of records) {
      const vehicle = enrichVehicle(vehicleRecord);
      await client.query(
        `
          INSERT INTO vehicles (
            id,
            dealer_id,
            make,
            model,
            year,
            price,
            size,
            use_case_json,
            powertrain,
            priority_json,
            region,
            blurb,
            transmission,
            images_json,
            vehicle_style,
            monthly_maintenance_estimate,
            maintenance_level
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9, $10::jsonb, $11, $12, $13, $14::jsonb, $15, $16, $17
          )
        `,
        [
          Number(vehicle.id),
          Number(vehicle.dealerId),
          String(vehicle.make || ""),
          String(vehicle.model || ""),
          Number(vehicle.year),
          Number(vehicle.price),
          String(vehicle.size || ""),
          JSON.stringify(Array.isArray(vehicle.useCase) ? vehicle.useCase : []),
          String(vehicle.powertrain || ""),
          JSON.stringify(Array.isArray(vehicle.priority) ? vehicle.priority : []),
          String(vehicle.region || ""),
          String(vehicle.blurb || ""),
          String(vehicle.transmission || "automatic"),
          JSON.stringify(Array.isArray(vehicle.images) ? vehicle.images : []),
          String(vehicle.vehicleStyle || "medium"),
          Number(vehicle.monthlyMaintenanceEstimate || 0),
          String(vehicle.maintenanceLevel || "medium"),
        ]
      );
    }
  });
}

async function replaceDealerReviewsPostgres(records) {
  await runInPostgresTransaction(async (client) => {
    await client.query("DELETE FROM dealer_reviews");

    for (const review of records) {
      await client.query(
        `
          INSERT INTO dealer_reviews (id, dealer_id, buyer_name, rating, text, created_at)
          VALUES ($1, $2, $3, $4, $5, $6)
        `,
        [
          Number(review.id),
          Number(review.dealerId),
          String(review.buyerName || ""),
          Number(review.rating || 0),
          String(review.text || ""),
          String(review.createdAt || new Date().toISOString()),
        ]
      );
    }
  });
}

async function replaceAgentAccountsPostgres(records) {
  await runInPostgresTransaction(async (client) => {
    await client.query("DELETE FROM agent_accounts");

    for (const account of records) {
      await client.query(
        `
          INSERT INTO agent_accounts (
            dealer_id,
            dealer_name,
            contact_name,
            email,
            phone,
            city,
            area,
            plan,
            account_type,
            created_at
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        `,
        [
          Number(account.dealerId),
          String(account.dealerName || ""),
          String(account.contactName || ""),
          String(account.email || "").toLowerCase(),
          String(account.phone || ""),
          String(account.city || ""),
          String(account.area || ""),
          String(account.plan || "starter"),
          String(account.accountType || "agent"),
          String(account.createdAt || new Date().toISOString()),
        ]
      );
    }
  });
}

async function replaceSystemMessagesPostgres(records) {
  await runInPostgresTransaction(async (client) => {
    await client.query("DELETE FROM system_messages");

    for (const message of records) {
      await client.query(
        `
          INSERT INTO system_messages (id, dealer_id, vehicle_id, sender_name, subject, body, created_at)
          VALUES ($1, $2, $3, $4, $5, $6, $7)
        `,
        [
          Number(message.id),
          Number(message.dealerId),
          message.vehicleId == null ? null : Number(message.vehicleId),
          String(message.from || ""),
          String(message.subject || ""),
          String(message.body || ""),
          String(message.createdAt || new Date().toISOString()),
        ]
      );
    }
  });
}

async function replaceSystemLeadsPostgres(records) {
  await runInPostgresTransaction(async (client) => {
    await client.query("DELETE FROM system_leads");

    for (const lead of records) {
      await client.query(
        `
          INSERT INTO system_leads (id, dealer_id, buyer_name, vehicle_name, created_at)
          VALUES ($1, $2, $3, $4, $5)
        `,
        [
          Number(lead.id),
          Number(lead.dealerId),
          String(lead.buyerName || ""),
          String(lead.vehicleName || ""),
          String(lead.createdAt || new Date().toISOString()),
        ]
      );
    }
  });
}

async function replaceEnterpriseLeadsPostgres(records) {
  await runInPostgresTransaction(async (client) => {
    await client.query("DELETE FROM enterprise_leads");

    for (const lead of records) {
      await client.query(
        `
          INSERT INTO enterprise_leads (id, company_name, contact_name, phone, email, stock_size, message, created_at)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        `,
        [
          Number(lead.id),
          String(lead.companyName || ""),
          String(lead.contactName || ""),
          String(lead.phone || ""),
          String(lead.email || "").toLowerCase(),
          String(lead.stockSize || ""),
          String(lead.message || ""),
          String(lead.createdAt || new Date().toISOString()),
        ]
      );
    }
  });
}

async function searchVehicles(preferences) {
  await initDatabase();

  const normalizedPreferences = normalizeSearchPreferences(preferences);
  const [vehicles, dealers] = await Promise.all([listVehicles(), listDealers()]);
  const matches = findMatches(vehicles, dealers, normalizedPreferences);

  return {
    preferences: normalizedPreferences,
    matches,
  };
}

function normalizeVehicleRow(row) {
  return {
    id: Number(row.id),
    dealerId: Number(row.dealerId),
    make: row.make,
    model: row.model,
    year: Number(row.year),
    price: Number(row.price),
    size: row.size,
    useCase: parseJsonArray(row.useCaseJson),
    powertrain: row.powertrain,
    priority: parseJsonArray(row.priorityJson),
    region: row.region,
    blurb: row.blurb,
    transmission: row.transmission,
    images: parseJsonArray(row.imagesJson),
    vehicleStyle: row.vehicleStyle,
    monthlyMaintenanceEstimate: Number(row.monthlyMaintenanceEstimate),
    maintenanceLevel: row.maintenanceLevel,
    createdAt: String(row.createdAt),
  };
}

function parseJsonArray(value) {
  if (Array.isArray(value)) {
    return value;
  }

  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  return [];
}

function readSnapshotFromSqliteFile(filePath) {
  if (!filePath || !fs.existsSync(filePath)) {
    return null;
  }

  try {
    const { DatabaseSync: SnapshotDatabase } = require("node:sqlite");
    const sourceDb = new SnapshotDatabase(filePath, { readOnly: true });
    const snapshot = {
      vehicles: safeSqliteReadAll(
        sourceDb,
        `SELECT
          id,
          dealer_id AS dealerId,
          make,
          model,
          year,
          price,
          size,
          use_case_json AS useCaseJson,
          powertrain,
          priority_json AS priorityJson,
          region,
          blurb,
          transmission,
          images_json AS imagesJson,
          vehicle_style AS vehicleStyle,
          monthly_maintenance_estimate AS monthlyMaintenanceEstimate,
          maintenance_level AS maintenanceLevel,
          created_at AS createdAt
        FROM vehicles`
      ).map(normalizeVehicleRow),
      dealers: safeSqliteReadAll(sourceDb, "SELECT id, name, phone, area, city FROM dealers"),
      dealerReviews: safeSqliteReadAll(
        sourceDb,
        `SELECT
          id,
          dealer_id AS dealerId,
          buyer_name AS buyerName,
          rating,
          text,
          created_at AS createdAt
        FROM dealer_reviews`
      ),
      agentAccounts: safeSqliteReadAll(
        sourceDb,
        `SELECT
          dealer_id AS dealerId,
          dealer_name AS dealerName,
          contact_name AS contactName,
          email,
          phone,
          city,
          area,
          plan,
          account_type AS accountType,
          created_at AS createdAt
        FROM agent_accounts`
      ),
      systemMessages: safeSqliteReadAll(
        sourceDb,
        `SELECT
          id,
          dealer_id AS dealerId,
          vehicle_id AS vehicleId,
          sender_name AS "from",
          subject,
          body,
          created_at AS createdAt
        FROM system_messages`
      ),
      systemLeads: safeSqliteReadAll(
        sourceDb,
        `SELECT
          id,
          dealer_id AS dealerId,
          buyer_name AS buyerName,
          vehicle_name AS vehicleName,
          created_at AS createdAt
        FROM system_leads`
      ),
      enterpriseLeads: safeSqliteReadAll(
        sourceDb,
        `SELECT
          id,
          company_name AS companyName,
          contact_name AS contactName,
          phone,
          email,
          stock_size AS stockSize,
          message,
          created_at AS createdAt
        FROM enterprise_leads`
      ),
    };

    if (typeof sourceDb.close === "function") {
      sourceDb.close();
    }

    return snapshot;
  } catch (error) {
    return null;
  }
}

function safeSqliteReadAll(sourceDb, sql) {
  try {
    return sourceDb.prepare(sql).all();
  } catch (error) {
    return [];
  }
}

function runInSqliteTransaction(callback) {
  sqliteDb.exec("BEGIN");
  try {
    callback();
    sqliteDb.exec("COMMIT");
  } catch (error) {
    sqliteDb.exec("ROLLBACK");
    throw error;
  }
}

async function runInPostgresTransaction(callback) {
  const client = await pgPool.connect();
  try {
    await client.query("BEGIN");
    await callback(client);
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

module.exports = {
  DB_PROVIDER,
  DATABASE_PATH,
  DATABASE_TARGET,
  initDatabase,
  getBootstrapState,
  replaceCollection,
  searchVehicles,
};
