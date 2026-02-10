
require('dotenv').config();
module.exports = {
    DATA_BASE_URL: process.env.DATA_BASE_URL,
    BaseUrl: `http://${process.env.NODE_APP_HOST}:${process.env.NODE_APP_PORT}`,
    jwtTokenInfo: {
        JWT_SECRETKEY: '',
        issuer: '',
        audience: '',
        algorithm: '',
        expiresIn: ''
    },
    adminJwtTokenInfo: {
        secretKey: '',
        issuer: '',
        audience: '',
        algorithm: '',
        expiresIn: ''
    },
    emailTokenInfo: {
        secretKey: '',
        issuer: '',
        audience: '',
        algorithm: '',
        expiresIn: ''
    },
    mobileTokenInfo: {
        secretKey: '',
        issuer: '',
        audience: '',
        algorithm: '',
        expiresIn: ''
    },
    passwordResetTokenInfo: {
        secretKey: '',
        issuer: '',
        audience: '',
        algorithm: '',
        expiresIn: ''
    },
    emailServiceInfo: {
        senderEmail: '',
        senderPassword: '',
        service: ''
    },
    bcrypt: {
        saltValue: ""
    },
    crypto: {
        secretKey: ''
    },
    aws: {
        accessKeyId: process.env.ACCESS_KEY_ID,
        secretAccessKey: process.env.SECRET_ACCESS_KEY,
        region: process.env.REGION,
        s3Bucket: process.env.BUCKET_NAME
    },
    awsmulter: {
        accessKeyId: '',
        secretAccessKey: '',
        region: '',
        s3Bucket:"" ,
        s3AvatarBucket: ""
    },
    socialLogin: {
        google_client_id: '',
        facebook_client_id: '',
        facebook_client_secret: ''
    },
    api_versions : {
        v1 : '/api/v1'
    },
    upload_path: 'public/uploads',
};