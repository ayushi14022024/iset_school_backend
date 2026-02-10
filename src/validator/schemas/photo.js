const PhotoSchema = {
    "type": "object",
    "properties": {
      "name": { "type": "string", "minLength": 1 },
      "event_photo": {
        "type": "string",
        "enum": ["JPEG", "PNG", "JPG"]
      },
      "isPaid": { "type": "boolean" },
      "price": { "type": "number", "minimum": 0 }
    },
    "required": ["name", "event_photo", "isPaid"],
    "additionalProperties": false
  }
  
  
  module.exports = {
    PhotoSchema,
  };
  