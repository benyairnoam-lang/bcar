const fs = require("fs");
const path = require("path");
const vm = require("vm");

let cachedDefaults = null;

function loadAppDefaults() {
  if (cachedDefaults) {
    return cachedDefaults;
  }

  const appSource = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
  const defaultVehiclesExpression = extractExpression(appSource, "defaultVehicles", "defaultDealers");
  const defaultDealersExpression = extractExpression(appSource, "defaultDealers", "defaultDealerReviews");
  const defaultDealerReviewsExpression = extractExpression(appSource, "defaultDealerReviews", "questions");
  const sandbox = { result: null };

  vm.runInNewContext(
    `
      const defaultVehicles = ${defaultVehiclesExpression};
      const defaultDealers = ${defaultDealersExpression};
      const defaultDealerReviews = ${defaultDealerReviewsExpression};
      result = { defaultVehicles, defaultDealers, defaultDealerReviews };
    `,
    sandbox,
    { timeout: 1000 }
  );

  cachedDefaults = sandbox.result;
  return cachedDefaults;
}

function extractExpression(source, variableName, nextVariableName) {
  const pattern = new RegExp(`const ${variableName} = ([\\s\\S]*?)\\r?\\n\\r?\\nconst ${nextVariableName} =`);
  const match = source.match(pattern);
  if (!match) {
    throw new Error(`Could not extract ${variableName} from app.js`);
  }

  return match[1].trim().replace(/;$/, "");
}

module.exports = {
  loadAppDefaults,
};
