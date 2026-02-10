const userPostSchema = {
  "type": "object",
  "properties": {
    "user_name": { "type": "string", "maxLength": 255 },
    "access_token": { "type": "string", "maxLength": 255 },
    "address": { "type": "string", "maxLength": 255 },
    "user_email": { "type": "string", "pattern": '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,4}$' },
    "user_password": { "type": "string", "minLength": 6 },
    "is_account_verified": { "type": "boolean" },
    "mobile_no": { "type": "string", "pattern": "^[0-9]{6,15}$" },
    "agreedToTerms": { "type": "boolean" },
    "profile_pic": { "type": "string", "maxLength": 255 },
  },
  "required": ["user_email", "user_password"],
  "additionalProperties": false,
}

  
module.exports = {
  userPostSchema,
};
