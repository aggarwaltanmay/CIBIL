const engineConfig = {
  utilityEmphasis: 80,
  overdraftPenalty: 95,
  strictMode: true
};

const getConfig = () => engineConfig;

const updateConfig = (newConfig) => {
  if (newConfig.utilityEmphasis !== undefined) engineConfig.utilityEmphasis = Number(newConfig.utilityEmphasis);
  if (newConfig.overdraftPenalty !== undefined) engineConfig.overdraftPenalty = Number(newConfig.overdraftPenalty);
  if (newConfig.strictMode !== undefined) engineConfig.strictMode = Boolean(newConfig.strictMode);
  return engineConfig;
};

module.exports = { getConfig, updateConfig };
