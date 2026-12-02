function extractParam(paramName, valueType = "string_value", arrayCol = "event_params") {
  return `(SELECT value.${valueType} FROM UNNEST(${arrayCol}) WHERE key = '${paramName}')`;
}

module.exports = { extractParam };