const videoSchema = {
  "type": "object",
  "properties": {
    "params": {
      "type": "object",
      "properties": {
        "videoId": { "type": "string", "minLength": 1 }
      },
      "required": ["videoId"],
      "additionalProperties": false
    },
    "body": {
      "type": "object",
      "properties": {                 // Include properties for your request body validation
        "property1": { "type": "string" },
        "property2": { "type": "number" }
      },
      "required": ["property1", "property2"],
      "additionalProperties": false
    }
  },
  "required": ["params", "body"],
  "additionalProperties": false
}

  
  
  module.exports = {
    videoSchema,
  };