const uuid = require('uuid/v4');
const aws = require("aws-sdk");
const crypto = require("crypto");
const fs = require("fs");
const multer = require("multer");
const path = require('path');
const slug = require("slugify");
const config = require('../../config/environment');
const multerS3 = require('multer-s3')
const mimetype = require('../../config/constant');

aws.config.update({
	secretAccessKey: config.aws.secretAccessKey,
	accessKeyId: config.aws.accessKeyId,
	region: config.aws.region,
  s3Bucket :config.aws.s3Bucket
});
const S3 = new aws.S3();











// const multerUpload = require(''); // Replace with the actual path

const _fileFilter = (mimeTypes) => (_, file, cb) => {
  if (mimeTypes.length && !mimeTypes.includes(file.mimetype)) {
    const error = {
      message: `Please upload valid files like ${mimeTypes.join(",")}`,
      status: 400,
    };
    cb(error, true);
    return;
  }
  cb(null, true);
};

const uploadFile = () => {
  try {
    return multer({
      storage: multer.diskStorage({
        destination: (req, file, cb) => cb(null, path.join('public', 'uploads')),
        filename: (req, file, cb) => {
          const date = Date.now().toString();
          const uFileName = file.originalname?.replace(/[^a-z0-9.]/gi, "");
          let fileName = slug(`${date}_${uFileName}`, { lower: true });
          console.log("\n\n\n 3737373737fileNamefileName ",fileName);
          cb(null, fileName);
        },
      }),
      // You may need to pass mimeTypes to _fileFilter based on your implementation
      // fileFilter: _fileFilter(mimetype.ImageMIME_TYPES),
    });
  } catch (error) {
    throw error;
  }
};






let fileStorage = (type) => {
  let bucketName = '';
  console.log(type,"type....");
  try {
     for (let i = 0; i < type.length; i++) {
          const element = type[i];
              console.log(element,"multer file..........");
          if (element === 'File' || element === 'prjct_img' || element === 'images' || element === 'pressAssts' ||element === 'marketing_videos' ) {
              bucketName = config.aws.s3Bucket;
              console.log(bucketName,"bucketName..........");
          }
          else {
              throw new Error('Invalid type for aws s3 service');
          }
      }
      
      
      return multer({
          storage: multerS3({
              s3: S3,
              bucket: bucketName,
              contentType: multerS3.AUTO_CONTENT_TYPE,
              metadata: function (req, file, cb) {
                  cb(null,{
                      fileName: file.originalname,
                      mimetype: file.mimetype,
                  });
              },
              key: function (req, file, cb) {
                  let uploadedFileName = uuid() + '-' + file.fieldname + Date.now() + path.extname(file.originalname);
                  cb(null, uploadedFileName);
              }
          })
      });
  } catch(error) {
      throw error;
  }
};
const deleteFile = (filePath) => fs.unlink(filePath);



const uploadFileToS3 = async (files) => {
  try {
    
	  const fileContent = fs.createReadStream(files.path);
	  const params = {
		Bucket: config.aws.s3Bucket,
		Key: `file/${Date.now()}_${files.originalname}`,
		Body: fileContent,
	  };
  
	  const data = await S3.upload(params).promise();
	  fs.unlinkSync(files.path);				 // Delete the uploaded file from the local filesystem
	  console.log(`${files.originalname} deleted from local after uploading to AWS `);
  
	  return data.Location;
	} catch (error) {
	  console.error("Error in Uploading Files:", error);

	  // Re-throw the error to be caught at the higher level
	  throw new Error("Error in Uploading Files");
	}
}


const uploadFileToS3ForProfile = (folderName = null, mimeTypes = []) => {
  try {
    return multer({
      storage: multer.diskStorage({
        destination: (req, file, cb) => cb(null, helper.buildPath("public", "uploads")),
        filename: (req, file, cb) => {
          const date = Date.now().toString();
          const uFileName = file.originalname?.replace(/[^a-z0-9.]/gi, "");
          let fileName = slug(`${date}_${uFileName}`, { lower: true });
          cb(null, fileName);
        },
      }),
      // fileFilter: _fileFilter(mimeTypes),
    });
  } catch (error) {
    throw error;
  }
};

const uploadUserDocument = (folderName = null, mimeTypes = []) => {
  try {
    var imageNameArry = [];
    return multer({
      storage: multer.diskStorage({
        destination: (req, file, cb) => cb(null, helper.buildPath("public", "uploads/user_documents")),
        filename: (req, file, cb) => {
          const date = Date.now().toString();
          const uFileName = file.originalname?.replace(/[^a-z0-9.]/gi, "");
          let fileName = slug(`${date}_${uFileName}`, { lower: true });
          imageNameArry.push(fileName);
          cb(null, fileName);
        },
      }),
      fileFilter: _fileFilter(mimeTypes),
    });
  } catch (error) {
    throw error;
  }

}


// Function to delete files from Amazon S3
const deleteFromS3 = (fileLocation) => {
  const fileKey = fileLocation?.replace(`${process.env.AWS_BUCKET_KEY}/`, "");

  return new Promise((res, rej) => {
    if (!fileKey) res(false);

    const params = { Bucket: process.env.AWS_BUCKET_NAME, Key: fileKey };

    S3.deleteObject(params, (err, data) => {
      if (err) {
        console.log(err, err.stack);
        rej(err);
      } else {
        res(true);
        console.log("File deleted"); // deleted
      }
    });
  });
};


// Add other functions or exports as needed

module.exports = {
  uploadFileToS3,
  deleteFromS3,
 fileStorage,
  uploadFile,
  deleteFile,
  uploadFileToS3ForProfile,
  uploadUserDocument,
};
