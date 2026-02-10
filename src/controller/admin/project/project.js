'use strict';
const logger = require("../../../helpers/logger");
const log = new logger("adminAuthController").getChildLogger();
const dbService = require("../../../dataBase/db-services");
const httpErrors = require('http-errors');
const sendResponse = require("../../../helpers/customResponse");
const multer = require('../../../helpers/multer/multer');
const { json } = require("body-parser");
const projectModel = dbService.Project;



module.exports = {
    addProject: async (req, res, next) => {
        try {
         
            // console.log(req.body,"body...........");
            // console.log(req.files,"files.......");
            const { name, title, content, project_link, pressLink , to_date ,from_date , imgtitle} = req.body;
            const { images, marketing_videos, prjct_img, pressAssts } = req.files;
    
            const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w.-]*)*\/?$/;

            // Check if project_link is provided and it matches the URL pattern
            if (!project_link || !urlPattern.test(project_link)) {
              // If project_link is missing or not a valid URL, handle the validation error
              return res.status(400).json({ error: 'Invalid project_link provided' });
            }

            // Validation for images, to_date, from_date, imgtitle
            if ((images || to_date || from_date || imgtitle) && !(images && to_date && from_date && imgtitle)) {
                return res.status(400).json({ error: "images, to_date, from_date, and imgtitle are required together!" });
            }
    
            // Validation for pressLink and pressAssts
            if (pressLink=="" && pressAssts) {
                return res.status(400).json({ error: "pressLink is required!" });
            }
            if(pressAssts){
                for (let i = 0; i < pressLink.length; i++) {
                    const element = pressLink[i];
                    if (element=="" ) {
                        return res.status(400).json({ error: "pressLink should not contain empty strings!" });
                    }
                }
            }
            
        //   console.log(req.body.pressAssts,"req.body.pressAssts...........");
        //     if (pressLink && req.body.pressAssts=="function File() { [native code] }") {
        //         console.log("assets.........");
        //         return res.status(400).json({ error: "pressAssts is required!" });
        //     }
    

        if (Array.isArray(req.body.pressAssts)) {
            console.log("array body assert........");
            if (req.body.pressAssts.map(link => link === 'function File() { [native code] }')) {
                return res.status(400).json({ error: "pressAssts is required!" });
            }
        }
        
        if (typeof req.body.pressAssts === 'string') {
            console.log("string body assert........");
            if (pressLink && req.body.pressAssts=="function File() { [native code] }") {
                return res.status(400).json({ error: "pressAssts is required!" });
            }
        }

            const ProjectimageFiles = req.files['prjct_img'];
            const Projectimagesdata = ProjectimageFiles.map(file => {
                return file.location;
            });
           
            // Log project details
            // basic filed
            if (name && title && content && project_link && prjct_img  && !marketing_videos  && !pressLink && !pressAssts  && !to_date && !from_date && !imgtitle && !images  ) {
                // Build project object
                let projctObj = {
                    name: name,
                    title: title,
                    content: content,
                    project_link: project_link,
                    prjct_img: Projectimagesdata,
                };
    
                const project = await projectModel.createProject(projctObj);
                if (!project) {
                    console.log('Project not added in DB, error while adding project');
                    return res.status(400).json({ error: "Error while adding project!" });
                }
                
                return res.status(200).json({ message: "Project added successfully.", project: project });
            }
            // basic,market
            if (name && title && content && project_link && prjct_img  && marketing_videos  && !pressLink && !pressAssts  && !to_date && !from_date && !imgtitle && !images  ) {
               
                const marketing_videosFiles = req.files['marketing_videos'];
                const marketing_videosdata = marketing_videosFiles.map(file => {
                    return file.location;
                });
                
    
                // Build project object
                let projctObj = {
                    name: name,
                    title: title,
                    content: content,
                    project_link: project_link,
                    prjct_img: Projectimagesdata,
                    marketing_videos: marketing_videosdata
                };
    
                // Process project details and files as needed
                
                // Here, you can proceed with saving project details and files to your database
                
                // Send response
                const project = await projectModel.createProject(projctObj);
                if (!project) {
                    console.log('Project not added in DB, error while adding project');
                    return res.status(400).json({ error: "Error while adding project!" });
                }
                
                return res.status(200).json({ message: "Project added successfully.", project: project });
            }
             // press,basic,market
            if (name && title && content && project_link && prjct_img  && marketing_videos  && pressLink && pressAssts  && !to_date && !from_date && !imgtitle && !images ) {
           
       
            const pressAsstsFiles = req.files['pressAssts'];
            const pressAsstsdata = pressAsstsFiles.map(file => {
                return file.location;
            });
            const marketing_videosFiles = req.files['marketing_videos'];
            const marketing_videosdata = marketing_videosFiles.map(file => {
                return file.location;
            });
            
    
                // Build project object
                let projctObj = {
                    name: name,
                    title: title,
                    content: content,
                    project_link: project_link,
                    pressLink: pressLink,
                    pressAssts: pressAsstsdata,
                    prjct_img: Projectimagesdata,
                    marketing_videos: marketing_videosdata
                };
    
                // Process project details and files as needed
                
                // Here, you can proceed with saving project details and files to your database
                
                // Send response
                const project = await projectModel.createProject(projctObj);
                if (!project) {
                    console.log('Project not added in DB, error while adding project');
                    return res.status(400).json({ error: "Error while adding project!" });
                }
                
                return res.status(200).json({ message: "Project added successfully.", project: project });
            }
               // press,basic
            if (name && title && content && project_link && prjct_img  && !marketing_videos  && pressLink && pressAssts  && !to_date && !from_date && !imgtitle && !images ) {
             
                const pressAsstsFiles = req.files['pressAssts'];
                const pressAsstsdata = pressAsstsFiles.map(file => {
                    return file.location;
                });
             
                
    
                // Build project object
                let projctObj = {
                    name: name,
                    title: title,
                    content: content,
                    project_link: project_link,
                    pressLink: pressLink,
                    pressAssts: pressAsstsdata,
                    prjct_img: Projectimagesdata,
                  };
    
                // Process project details and files as needed
                
                // Here, you can proceed with saving project details and files to your database
                
                // Send response
                const project = await projectModel.createProject(projctObj);
                if (!project) {
                    console.log('Project not added in DB, error while adding project');
                    return res.status(400).json({ error: "Error while adding project!" });
                }
                
                return res.status(200).json({ message: "Project added successfully.", project: project });
            }
             //  basic,media

             if (name && title && content && project_link && prjct_img  && !marketing_videos  && !pressLink && !pressAssts  && to_date && from_date && imgtitle && images ) {
               console.log("a gye.........");
               
               
                const imagesFiles = req.files['images'];
                const imagesdata = imagesFiles.map(file => {
                    return file.location;
                });
               
                
    
                // Build project object
                let projctObj = {
                    name: name,
                    title: title,
                    content: content,
                    project_link: project_link,
                    imgtitle: imgtitle,
                    to_date: to_date,
                    from_date: from_date,
                    images: imagesdata,
                    prjct_img: Projectimagesdata,
                  };
    
                // Process project details and files as needed
                
                // Here, you can proceed with saving project details and files to your database
                
                // Send response
                console.log(projctObj,"object.........");
                const project = await projectModel.createProject(projctObj);
                console.log(project,"project..........");
                if (!project) {
                    console.log('Project not added in DB, error while adding project');
                    return res.status(400).json({ error: "Error while adding project!" });
                }
                console.log("Project added successfully.");
                return res.status(200).json({ message: "Project added successfully.", project: project });
            }
 // basic,market,media

 if (name && title && content && project_link && prjct_img  && marketing_videos  && !pressLink && !pressAssts  && to_date && from_date && imgtitle && images ) {
    const imagesFiles = req.files['images'];
            const imagesdata = imagesFiles.map(file => {
                return file.location;
            });
         
            const marketing_videosFiles = req.files['marketing_videos'];
            const marketing_videosdata = marketing_videosFiles.map(file => {
                return file.location;
            });
            

    // Build project object
    let projctObj = {
        name: name,
        title: title,
        content: content,
        project_link: project_link,
        imgtitle: imgtitle,
        to_date: to_date,
        from_date: from_date,
        images: imagesdata,
        prjct_img: Projectimagesdata,
        marketing_videos: marketing_videosdata
    };

    // Process project details and files as needed
    
    // Here, you can proceed with saving project details and files to your database
    
    // Send response
    const project = await projectModel.createProject(projctObj);
    if (!project) {
        console.log('Project not added in DB, error while adding project');
        return res.status(400).json({ error: "Error while adding project!" });
    }
    
    return res.status(200).json({ message: "Project added successfully.", project: project });
}

  //  press,basic,media

  if (name && title && content && project_link && prjct_img  && !marketing_videos  && pressLink && pressAssts  && to_date && from_date && imgtitle && images ) {
    const imagesFiles = req.files['images'];
    const imagesdata = imagesFiles.map(file => {
        return file.location;
    });
    const pressAsstsFiles = req.files['pressAssts'];
    const pressAsstsdata = pressAsstsFiles.map(file => {
        return file.location;
    });
 
    

    // Build project object
    let projctObj = {
        name: name,
        title: title,
        content: content,
        project_link: project_link,
        imgtitle: imgtitle,
        to_date: to_date,
        from_date: from_date,
        pressLink: pressLink,
        pressAssts: pressAsstsdata,
        images: imagesdata,
        prjct_img: Projectimagesdata,
        };

    // Process project details and files as needed
    
    // Here, you can proceed with saving project details and files to your database
    
    // Send response
    const project = await projectModel.createProject(projctObj);
    if (!project) {
        console.log('Project not added in DB, error while adding project');
        return res.status(400).json({ error: "Error while adding project!" });
    }
    
    return res.status(200).json({ message: "Project added successfully.", project: project });
}

            //  press,basic,market,media

  if (name && title && content && project_link && to_date && from_date && imgtitle && pressLink && images && marketing_videos && prjct_img && pressAssts) {
                console.log('pressLink:', pressLink);
                console.log('pressAssts:', pressAssts);
                const imagesFiles = req.files['images'];
                const imagesdata = imagesFiles.map(file => {
                    return file.location;
                });
                const pressAsstsFiles = req.files['pressAssts'];
                const pressAsstsdata = pressAsstsFiles.map(file => {
                    return file.location;
                });
                const marketing_videosFiles = req.files['marketing_videos'];
                const marketing_videosdata = marketing_videosFiles.map(file => {
                    return file.location;
                });
                
                // Build project object
                let projctObj = {
                    name: name,
                    title: title,
                    content: content,
                    project_link: project_link,
                    imgtitle: imgtitle,
                    to_date: to_date,
                    from_date: from_date,
                    pressLink: pressLink,
                    pressAssts: pressAsstsdata,
                    images: imagesdata,
                    prjct_img: Projectimagesdata,
                    marketing_videos: marketing_videosdata
                };
    
                // Process project details and files as needed
                
                // Here, you can proceed with saving project details and files to your database
                
                // Send response
                const project = await projectModel.createProject(projctObj);
                if (!project) {
                    console.log('Project not added in DB, error while adding project');
                    return res.status(400).json({ error: "Error while adding project!" });
                }
                
                return res.status(200).json({ message: "Project added successfully.", project: project });
            }
    
        } catch (err) {
            console.error("Failed to add project:", err);
            return res.status(500).json({ error: "Failed to add project!" });
        }
    }
    ,



 

    getAllProjects: async (req, res, next) => {
        try {
            let query = {} ,response = {} ;  
            // const pageInfo = lib.checkPagination(req.query);
            const allProjects = await projectModel.getProjectDetailsByQuery(query,'',"");
            if (!allProjects) {
                response.msg = "no project found"
                return sendResponse.success(res,response)
            }
            response.data = {
                projects: allProjects.data,
                total: allProjects.total
            };
            response.msg = "projects fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get projectList  with error::", err);
            next(err); 
        }
    },
    getProjectDetailsById: async (req, res, next) => {
        try {
            let query = {} ,response = {} ;  
            const project = await projectModel.getProjectDetailsById({_id:req.params.prjctId});
            if (!project) {
                response.msg = "no project found"
                return sendResponse.success(res,response)
            }
            response.data = project;
            response.msg = "project fetched successfully";
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to get projectList  with error::", err);
            next(err); 
        }
    },

    // updateProjectById: async (req, res, next) => {
    //     try {
    //         let response = {};
    //         let queryOj = {_id: req.params.prjctId };
    //         let updateObj = {
    //             name: req.body.name,
    //             title: req.body.title,
    //             content: req.body.content,
    //             project_link: req.body.project_link,
                
    //         }
    //         if (req.file) {
    //             const imageUrl = await multer.uploadFileToS3(req.file)
    //             updateObj.prjct_img = imageUrl;
    //         }
    //         const project = await projectModel.updateProjectDetailsById(queryOj,updateObj);
    //         response.data = project;
    //         response.msg = "Project updated successfully.";
    //         return sendResponse.success(res, response);
    //     } catch (err) {
    //         log.error("failed to update project with error::", err);
    //         next(err);
    //     }
    // },

//     updateProjectById: async (req, res, next) => {
//         console.log("a gye........");
//         try {
//             let response = {};
//             let queryOj = {_id: req.params.prjctId };




//             console.log(req.body,"body...........");
//             console.log(req.files,"files.......");
//             const { name, title, content, project_link, pressLink , to_date ,from_date , imgtitle,} = req.body;
//             const { images, marketing_videos, prjct_img, pressAssts } = req.files;
    
//             // Validation for images, to_date, from_date, imgtitle
//             if ((images || to_date || from_date || imgtitle || req.body.images) && !(images && to_date && from_date && imgtitle && req.body.images)) {
//                 return res.status(400).json({ error: "images, to_date, from_date, and imgtitle are required together!" });
//             }
    
//             // Validation for pressLink and pressAssts
//             if (pressLink=="" && pressAssts) {
//                 return res.status(400).json({ error: "pressLink is required!" });
//             }
//             if(pressAssts){
//                 for (let i = 0; i < pressLink.length; i++) {
//                     const element = pressLink[i];
//                     if (element=="" ) {
//                         return res.status(400).json({ error: "pressLink should not contain empty strings!" });
//                     }
//                 }
//             }
            
          
//             if (pressLink && req.body.pressAssts=="function File() { [native code] }") {
//                 return res.status(400).json({ error: "pressAssts is required!" });
//             }
    

//             const ProjectimageFiles = req.files['prjct_img'];
//             const Projectimagesdata = ProjectimageFiles?.map(file => {
//                 return file.location;
//             });
           
//             // Log project details
//             // basic filed
//             if (name && title && content && project_link && (prjct_img || req.body.prjct_img) && !marketing_videos  && !pressLink && !pressAssts  && !to_date && !from_date && !imgtitle && !images  ) {
//                 // Build project object

             
//                 console.log(Projectimagesdata , "------>")
//                 let projctObj = {
//                     name: name,
//                     title: title,
//                     content: content,
//                     project_link: project_link,
//                     prjct_img: Projectimagesdata  ? Projectimagesdata : req.body.prjct_img,
//                 };
    

           

//                 const project = await projectModel.updateProjectDetailsById(queryOj,projctObj);
//                 if (!project) {
//                     console.log('Project not added in DB, error while adding project');
//                     return res.status(400).json({ error: "Error while adding project!" });
//                 }
                
//                 return res.status(200).json({ message: "Project updated successfully.", project: project });
//             }
//             // basic,market
//             if (name && title && content && project_link && (prjct_img || req.body.prjct_img)  && (marketing_videos ||req.body.marketing_videos || (marketing_videos &&  req.body.marketing_videos ))  && !pressLink && !pressAssts  && !to_date && !from_date && !imgtitle && !images  ) {
               
//                 const marketing_videosFiles = req.files['marketing_videos'];
//                 const marketing_videosdata = marketing_videosFiles?.map(file => {
//                     return file.location;
//                 });
//                 const marketing_videosbodydata=[]
//                 if(typeof req.body.marketing_videos==Array){
//                       marketing_videosbodydata = req.body.marketing_videos?.map(link => {
//                         return link
//                     });
//                 }
               
                
    
//                 // Build project object
//                 let projctObj = {
//                     name: name,
//                     title: title,
//                     content: content,
//                     project_link: project_link,
//                     prjct_img: Projectimagesdata  ? Projectimagesdata : req.body.prjct_img,
//                     marketing_videos: (marketing_videosdata ? marketing_videosdata:marketing_videosbodydata )||((typeof req.body.marketing_videos === 'string' && req.body.marketing_videos.length!==0)?req.body.marketing_videos:[]) 
//                 };
    
//                 // Process project details and files as needed
                
//                 // Here, you can proceed with saving project details and files to your database
                
//                 // Send response
//                 const project = await projectModel.updateProjectDetailsById(queryOj,projctObj);
//                 if (!project) {
//                     console.log('Project not added in DB, error while adding project');
//                     return res.status(400).json({ error: "Error while adding project!" });
//                 }
                
//                 return res.status(200).json({ message: "Project updated successfully.", project: project });
//             }
//              // press,basic,market
//             if (name && title && content && project_link && (prjct_img || req.body.prjct_img)  && (marketing_videos ||req.body.marketing_videos || (marketing_videos &&  req.body.marketing_videos ))  && pressLink && pressAssts  && !to_date && !from_date && !imgtitle && !images ) {
           
       
//             const pressAsstsFiles = req.files['pressAssts'];
//             const pressAsstsdata = pressAsstsFiles.map(file => {
//                 return file.location;
//             });
//             const marketing_videosFiles = req.files['marketing_videos'];
//                 const marketing_videosdata = marketing_videosFiles?.map(file => {
//                     return file.location;
//                 });
//                 const marketing_videosbodydata=[]
//                 if(typeof req.body.marketing_videos==Array){
//                       marketing_videosbodydata = req.body.marketing_videos?.map(link => {
//                         return link
//                     });
//                 }
               
            
    
//                 // Build project object
//                 let projctObj = {
//                     name: name,
//                     title: title,
//                     content: content,
//                     project_link: project_link,
//                     pressLink: pressLink,
//                     pressAssts: pressAsstsdata,
//                     prjct_img:Projectimagesdata  ? Projectimagesdata : req.body.prjct_img,
//                     marketing_videos:  (marketing_videosdata ? marketing_videosdata:marketing_videosbodydata )||((typeof req.body.marketing_videos === 'string' && req.body.marketing_videos.length!==0)?req.body.marketing_videos:[]) 
//                 };
    
//                 // Process project details and files as needed
                
//                 // Here, you can proceed with saving project details and files to your database
                
//                 // Send response
//                 const project = await projectModel.updateProjectDetailsById(queryOj,projctObj);
//                 if (!project) {
//                     console.log('Project not added in DB, error while adding project');
//                     return res.status(400).json({ error: "Error while adding project!" });
//                 }
                
//                 return res.status(200).json({ message: "Project updated successfully.", project: project });
//             }
//                // press,basic
//             if (name && title && content && project_link && (prjct_img || req.body.prjct_img)  && !marketing_videos  && pressLink && pressAssts  && !to_date && !from_date && !imgtitle && !images ) {
             
//                 const pressAsstsFiles = req.files['pressAssts'];
//                 const pressAsstsdata = pressAsstsFiles.map(file => {
//                     return file.location;
//                 });
             
                
    
//                 // Build project object
//                 let projctObj = {
//                     name: name,
//                     title: title,
//                     content: content,
//                     project_link: project_link,
//                     pressLink: pressLink,
//                     pressAssts: pressAsstsdata,
//                     prjct_img: Projectimagesdata  ? Projectimagesdata : req.body.prjct_img,
//                   };
    
//                 // Process project details and files as needed
                
//                 // Here, you can proceed with saving project details and files to your database
                
//                 // Send response
//                 const project = await projectModel.updateProjectDetailsById(queryOj,projctObj);
//                 if (!project) {
//                     console.log('Project not added in DB, error while adding project');
//                     return res.status(400).json({ error: "Error while adding project!" });
//                 }
                
//                 return res.status(200).json({ message: "Project updated successfully.", project: project });
//              }
//              //  basic,media

//              if (name && title && content && project_link && (prjct_img || req.body.prjct_img)  && !marketing_videos  && !pressLink && !pressAssts  && to_date && from_date && imgtitle && (images || req.body.images)) {
            

//                 const imgFiles = req.files['images'];
//                 const imgdata = imgFiles?.map(file => {
//                     return file.location;
//                 });
//                 const imgbodydata=[]
//                 if(typeof req.body.images==Array){
//                     imgbodydata = req.body.images?.map(link => {
//                         return link
//                     });
//                 }
                
    
//                 // Build project object
//                 let projctObj = {
//                     name: name,
//                     title: title,
//                     content: content,
//                     project_link: project_link,
//                     imgtitle: imgtitle,
//                     to_date: to_date,
//                     from_date: from_date,
//                     images:  imgdata || imgbodydata || imgbodystring ,
//                     prjct_img: Projectimagesdata  ? Projectimagesdata : req.body.prjct_img,
//                   };
    
//                 // Process project details and files as needed
                
//                 // Here, you can proceed with saving project details and files to your database
                
//                 // Send response
//                 const project = await projectModel.updateProjectDetailsById(queryOj,projctObj);
//                 if (!project) {
//                     console.log('Project not added in DB, error while adding project');
//                     return res.status(400).json({ error: "Error while adding project!" });
//                 }
                
//                 return res.status(200).json({ message: "Project updated successfully.", project: project });
//             }
//  // basic,market,media

//  if (name && title && content && project_link && (prjct_img || req.body.prjct_img)  && (marketing_videos ||req.body.marketing_videos || (marketing_videos &&  req.body.marketing_videos ))  && !pressLink && !pressAssts  && to_date && from_date && imgtitle && (images || req.body.images || (images && req.body.images))) {
//     const imgFiles = req.files['images'];
//     const imgdata = imgFiles?.map(file => {
//         return file.location;
//     });
//     const imgbodydata=[]
//     if(typeof req.body.images==Array){
//         imgbodydata = req.body.images?.map(link => {
//             return link
//         });
//     }
         
//             const marketing_videosFiles = req.files['marketing_videos'];
//             const marketing_videosdata = marketing_videosFiles?.map(file => {
//                 return file.location;
//             });
//             const marketing_videosbodydata=[]
//             if(typeof req.body.marketing_videos==Array){
//                   marketing_videosbodydata = req.body.marketing_videos?.map(link => {
//                     return link
//                 });
//             }
           
            

//     // Build project object
//     let projctObj = {
//         name: name,
//         title: title,
//         content: content,
//         project_link: project_link,
//         imgtitle: imgtitle,
//         to_date: to_date,
//         from_date: from_date,
//         images:  imgdata || imgbodydata || imgbodystring ,
//         prjct_img: Projectimagesdata  ? Projectimagesdata : req.body.prjct_img,
//         marketing_videos:  (marketing_videosdata ? marketing_videosdata:marketing_videosbodydata )||((typeof req.body.marketing_videos === 'string' && req.body.marketing_videos.length!==0)?req.body.marketing_videos:[]) 
//     };

//     // Process project details and files as needed
    
//     // Here, you can proceed with saving project details and files to your database
    
//     // Send response
//     const project = await projectModel.updateProjectDetailsById(queryOj,projctObj);
//     if (!project) {
//         console.log('Project not added in DB, error while adding project');
//         return res.status(400).json({ error: "Error while adding project!" });
//     }
    
//     return res.status(200).json({ message: "Project updated successfully.", project: project });
// }

//   //  press,basic,media

//   if (name && title && content && project_link && (prjct_img || req.body.prjct_img)  && !marketing_videos  && pressLink && pressAssts  && to_date && from_date && imgtitle && (images || req.body.images || (images && req.body.images))) {
//     const imgFiles = req.files['images'];
//     const imgdata = imgFiles?.map(file => {
//         return file.location;
//     });
//     const imgbodydata=[]
//     if(typeof req.body.images==Array){
//         imgbodydata = req.body.images?.map(link => {
//             return link
//         });
//     }
    
//     const pressAsstsFiles = req.files['pressAssts'];
//     const pressAsstsdata = pressAsstsFiles.map(file => {
//         return file.location;
//     });
 
    

//     // Build project object
//     let projctObj = {
//         name: name,
//         title: title,
//         content: content,
//         project_link: project_link,
//         imgtitle: imgtitle,
//         to_date: to_date,
//         from_date: from_date,
//         pressLink: pressLink,
//         pressAssts: pressAsstsdata,
//         images:  imgdata || imgbodydata || imgbodystring ,
//         prjct_img: Projectimagesdata  ? Projectimagesdata : req.body.prjct_img,
//         };

//     // Process project details and files as needed
    
//     // Here, you can proceed with saving project details and files to your database
    
//     // Send response
//     const project = await projectModel.updateProjectDetailsById(queryOj,projctObj);
//     if (!project) {
//         console.log('Project not added in DB, error while adding project');
//         return res.status(400).json({ error: "Error while adding project!" });
//     }
    
//     return res.status(200).json({ message: "Project updated successfully.", project: project });
// }

//             //  press,basic,market,media

//   if (name && title && content && project_link && to_date && from_date && imgtitle && pressLink && (images || req.body.images || (images && req.body.images))&& (marketing_videos ||req.body.marketing_videos || (marketing_videos &&  req.body.marketing_videos )) && (prjct_img || req.body.prjct_img) && pressAssts) {
//                 console.log('pressLink:', pressLink);
//                 console.log('pressAssts:', pressAssts);
//                 const imgFiles = req.files['images'];
//                 const imgdata = imgFiles?.map(file => {
//                     return file.location;
//                 });
//                 const imgbodydata=[]
//                 if(typeof req.body.images==Array){
//                     imgbodydata = req.body.images?.map(link => {
//                         return link
//                     });
//                 }
                
//                 const pressAsstsFiles = req.files['pressAssts'];
//                 const pressAsstsdata = pressAsstsFiles.map(file => {
//                     return file.location;
//                 });
//                 const marketing_videosFiles = req.files['marketing_videos'];
//                 const marketing_videosdata = marketing_videosFiles?.map(file => {
//                     return file.location;
//                 });
//                 const marketing_videosbodydata=[]
//                 if(typeof req.body.marketing_videos==Array){
//                       marketing_videosbodydata = req.body.marketing_videos?.map(link => {
//                         return link
//                     });
//                 }
               
                
//                 // Build project object
//                 let projctObj = {
//                     name: name,
//                     title: title,
//                     content: content,
//                     project_link: project_link,
//                     imgtitle: imgtitle,
//                     to_date: to_date,
//                     from_date: from_date,
//                     pressLink: pressLink,
//                     pressAssts: pressAsstsdata,
//                     images:  imgdata || imgbodydata || imgbodystring ,
//                     prjct_img: Projectimagesdata  ? Projectimagesdata : req.body.prjct_img,
//                     marketing_videos:  (marketing_videosdata ? marketing_videosdata:marketing_videosbodydata )||((typeof req.body.marketing_videos === 'string' && req.body.marketing_videos.length!==0)?req.body.marketing_videos:[]) 
//                 };
    
//                 // Process project details and files as needed
                
//                 // Here, you can proceed with saving project details and files to your database
                
//                 // Send response
//                 const project = await projectModel.updateProjectDetailsById(queryOj,projctObj);
//                 if (!project) {
//                     console.log('Project not added in DB, error while adding project');
//                     return res.status(400).json({ error: "Error while adding project!" });
//                 }
                
//                 return res.status(200).json({ message: "Project updated successfully.", project: project });
//             }

//         } catch (err) {
//             log.error("failed to update project with error::", err);
//             next(err);
//         }
//     },



updateProjectById: async (req, res, next) => {
    console.log("a gye........");
    try {
        let response = {};
        let queryOj = {_id: req.params.prjctId };




        console.log(req.body,"body...........");
        console.log(req.files,"files.......");
        const { name, title, content, project_link, pressLink , to_date ,from_date , imgtitle,} = req.body;
        const { images, marketing_videos, prjct_img, pressAssts } = req.files;


        const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w.-]*)*\/?$/;

        // Check if project_link is provided and it matches the URL pattern
        if ( !urlPattern.test(project_link)) {
          // If project_link is missing or not a valid URL, handle the validation error
          return res.status(400).json({ error: 'Invalid project_link provided' });
        }
        // Validation for images, to_date, from_date, imgtitle
        if (( to_date || from_date || imgtitle || (images ||req.body.images)) && !(imgtitle && to_date && from_date && ((images || req.body.images)))) {
            return res.status(400).json({ error: "images, to_date, from_date, and imgtitle are required together!" });
        }

        // Validation for pressLink and pressAssts
        if (pressLink=="" && pressAssts) {
            return res.status(400).json({ error: "pressLink is required!" });
        }
        if(pressAssts || req.body.pressAssts){
            for (let i = 0; i < pressLink.length; i++) {
                const element = pressLink[i];
                if (element=="" ) {
                    return res.status(400).json({ error: "pressLink should not contain empty strings!" });
                }
            }
        }
        
       
       
        if (Array.isArray(req.body.pressAssts)) {
            console.log("array body assert........");
            if (req.body.pressAssts.some(link => link === 'function File() { [native code] }')) {
                return res.status(400).json({ error: "pressAssts is required!" });
            }
        }
        
        if (typeof req.body.pressAssts === 'string') {
            console.log("string body assert........");
            if (pressLink && req.body.pressAssts=="function File() { [native code] }") {
                return res.status(400).json({ error: "pressAssts is required!" });
            }
        }
        if (Array.isArray(req.files.pressAssts)) {
            console.log("array file assert........");
            if (req.files.pressAssts.some(file => file.originalname === 'function File() { [native code] }')) {
                return res.status(400).json({ error: "pressAssts is required!" });
            }
        }
        
        
        if (typeof req.files.pressAssts === 'string') {
            console.log("string file assert........");
            if (pressLink && req.files.pressAssts=="function File() { [native code] }") {
                return res.status(400).json({ error: "pressAssts is required!" });
            }
        }

      


        const ProjectimageFiles = req.files['prjct_img'];
        const Projectimagesdata = ProjectimageFiles?.map(file => {
            return file.location;
        });
       
        // Log project details
        // basic filed
        if (name && title && content && project_link && (prjct_img || req.body.prjct_img) && !marketing_videos && !req.body.marketing_videos && !pressLink && !pressAssts && !req.body.pressAssts && !req.body.pressAssts && !to_date && !from_date && !imgtitle && !images && !req.body.images ) {
            // Build project object

         
            console.log("basic........");
            let projctObj = {
                name: name,
                title: title,
                content: content,
                project_link: project_link,
                prjct_img: Projectimagesdata  ? Projectimagesdata : req.body.prjct_img,
            };


       

            const project = await projectModel.updateProjectDetailsById(queryOj,projctObj);
            if (!project) {
                console.log('Project not added in DB, error while adding project');
                return res.status(400).json({ error: "Error while adding project!" });
            }
            
            return res.status(200).json({ message: "Project updated successfully.", project: project });
        }
        // basic,market
        if (name && title && content && project_link && (prjct_img || req.body.prjct_img)  && (marketing_videos ||req.body.marketing_videos || (marketing_videos &&  req.body.marketing_videos ))  && !pressLink && !pressAssts && !req.body.pressAssts  && !to_date && !from_date && !imgtitle && !images && !req.body.images ) {
          console.log(" basic, market........");
    
    
       
            const marketing_videosalldata=[];
            const marketing_videosFiles = req.files['marketing_videos'];
                const marketing_videosdata = marketing_videosFiles?.map(file => marketing_videosalldata.push(file.location));
                let marketing_videosbodydata = [];
                let marketing_videosbodydatastring = '';
                if (Array.isArray(req.body.marketing_videos)) {
                    marketing_videosbodydata = req.body.marketing_videos.map(link => marketing_videosalldata.push(link));
                }
                if (typeof req.body.marketing_videos === 'string') {
                    marketing_videosbodydatastring = marketing_videosalldata.push(req.body.marketing_videos);
                }
            
                // Build project object
                let projectObj = {
                    name: name,
                    title: title,
                    content: content,
                    project_link: project_link,
                    prjct_img: Projectimagesdata ? Projectimagesdata : req.body.prjct_img,
                    marketing_videos: marketing_videosalldata
                };
            
                // Process project details and files as needed
            
                // Here, you can proceed with saving project details and files to your database
            
                // Send response
                const project = await projectModel.updateProjectDetailsById(queryOj, projectObj);
                if (!project) {
                    console.log('Project not added in DB, error while adding project');
                    return res.status(400).json({ error: "Error while adding project!" });
                }
            
                return res.status(200).json({ message: "Project updated successfully.", project: project });
            } 
         // press,basic,market
        if (name && title && content && project_link && (prjct_img || req.body.prjct_img)  && (marketing_videos ||req.body.marketing_videos || (marketing_videos &&  req.body.marketing_videos ))  && pressLink &&  (pressAssts ||req.body.pressAssts || (pressAssts &&  req.body.pressAssts ))  && !to_date && !from_date && !imgtitle && !images && !req.body.images ) {
             console.log("press, basic, market........");
    
    
    
                // ---------------------------------------------------------------------
                const pressAsstsalldata=[];
                let pressAsstsdata = "";
                if (req.files['pressAssts']) {
                    const pressAsstsFiles = req.files['pressAssts'];
                    pressAsstsdata = pressAsstsFiles.map(file => pressAsstsalldata.push(file.location));
                }
            
                let pressAsstsbodydata = [];
                let pressAsstsbodydatastring = '';
                if (Array.isArray(req.body.pressAssts)) {
                    pressAsstsbodydata = req.body.pressAssts.map(link => pressAsstsalldata.push(link));
                }
                if (typeof req.body.pressAssts === 'string') {
                    pressAsstsbodydatastring = pressAsstsalldata.push(req.body.pressAssts);
                }
            // --------------------------------------------------------------------------------------------------------------
              
            const marketing_videosalldata=[];
            const marketing_videosFiles = req.files['marketing_videos'];
                const marketing_videosdata = marketing_videosFiles?.map(file => marketing_videosalldata.push(file.location));
                let marketing_videosbodydata = [];
                let marketing_videosbodydatastring = '';
                if (Array.isArray(req.body.marketing_videos)) {
                    marketing_videosbodydata = req.body.marketing_videos.map(link => marketing_videosalldata.push(link));
                }
                if (typeof req.body.marketing_videos === 'string') {
                    marketing_videosbodydatastring = marketing_videosalldata.push(req.body.marketing_videos);
                }
            
                // Build project object
                let projectObj = {
                    name: name,
                    title: title,
                    content: content,
                    project_link: project_link,
                    pressLink: pressLink,
                    pressAssts: pressAsstsalldata,
                    prjct_img: Projectimagesdata ? Projectimagesdata : req.body.prjct_img,
                    marketing_videos: marketing_videosalldata
                };
            
                // Process project details and files as needed
            
                // Here, you can proceed with saving project details and files to your database
            
                // Send response
                const project = await projectModel.updateProjectDetailsById(queryOj, projectObj);
                if (!project) {
                    console.log('Project not added in DB, error while adding project');
                    return res.status(400).json({ error: "Error while adding project!" });
                }
            
                return res.status(200).json({ message: "Project updated successfully.", project: project });
            }  
           // press,basic
        if (name && title && content && project_link && (prjct_img || req.body.prjct_img)  && !marketing_videos && !req.body.marketing_videos && pressLink && (pressAssts ||req.body.pressAssts || (pressAssts &&  req.body.pressAssts ))   && !to_date && !from_date && !imgtitle && !images && !req.body.images ) {
            console.log("press,basic........");
           
    
      
    
                // ---------------------------------------------------------------------
                const pressAsstsalldata=[];
                let pressAsstsdata = "";
                if (req.files['pressAssts']) {
                    const pressAsstsFiles = req.files['pressAssts'];
                    pressAsstsdata = pressAsstsFiles.map(file => pressAsstsalldata.push(file.location));
                }
            
                let pressAsstsbodydata = [];
                let pressAsstsbodydatastring = '';
                if (Array.isArray(req.body.pressAssts)) {
                    pressAsstsbodydata = req.body.pressAssts.map(link => pressAsstsalldata.push(link));
                }
                if (typeof req.body.pressAssts === 'string') {
                    pressAsstsbodydatastring = pressAsstsalldata.push(req.body.pressAssts);
                }
            // --------------------------------------------------------------------------------------------------------------
              
         
            
                // Build project object
                let projectObj = {
                    name: name,
                    title: title,
                    content: content,
                    project_link: project_link,
                   
                    pressLink: pressLink,
                    pressAssts: pressAsstsalldata,
                 
                    prjct_img: Projectimagesdata ? Projectimagesdata : req.body.prjct_img,
                   
                };
            
                // Process project details and files as needed
            
                // Here, you can proceed with saving project details and files to your database
            
                // Send response
                const project = await projectModel.updateProjectDetailsById(queryOj, projectObj);
                if (!project) {
                    console.log('Project not added in DB, error while adding project');
                    return res.status(400).json({ error: "Error while adding project!" });
                }
            
                return res.status(200).json({ message: "Project updated successfully.", project: project });
            } 
         //  basic,media

         if (name && title && content && project_link && (prjct_img || req.body.prjct_img)  && !marketing_videos && !req.body.marketing_videos && !pressLink && !pressAssts && !req.body.pressAssts && to_date && from_date && imgtitle && (images || req.body.images || (images && req.body.images))) {
        
            console.log("basic,media........");
    
    
            const imagesalldata=[];
                const imgFiles = req.files['images'];
                const imgdata = imgFiles?.map(file => imagesalldata.push(file.location) );
                let imgbodydata = [];
                let imgbodystring = '';
                if (Array.isArray(req.body.images)) {
                    imgbodydata = req.body.images.map(link =>  imagesalldata.push(link));
                }
                if (typeof req.body.images === 'string') {
                    imgbodystring = imagesalldata.push(req.body.images);
                }
            
    
             
         
            
                // Build project object
                let projectObj = {
                    name: name,
                    title: title,
                    content: content,
                    project_link: project_link,
                    imgtitle: imgtitle,
                    to_date: to_date,
                    from_date: from_date,
                   
                    images: imagesalldata,
                    prjct_img: Projectimagesdata ? Projectimagesdata : req.body.prjct_img,
                  
                };
            
                // Process project details and files as needed
            
                // Here, you can proceed with saving project details and files to your database
            
                // Send response
                const project = await projectModel.updateProjectDetailsById(queryOj, projectObj);
                if (!project) {
                    console.log('Project not added in DB, error while adding project');
                    return res.status(400).json({ error: "Error while adding project!" });
                }
            
                return res.status(200).json({ message: "Project updated successfully.", project: project });
            }  
// basic,market,media

if (name && title && content && project_link && (prjct_img || req.body.prjct_img)  && (marketing_videos ||req.body.marketing_videos || (marketing_videos &&  req.body.marketing_videos ))  && !pressLink && !pressAssts && !req.body.pressAssts && to_date && from_date && imgtitle && (images || req.body.images || (images && req.body.images))) {
    console.log("basic,market,media........");
 
    const imagesalldata=[];
        const imgFiles = req.files['images'];
        const imgdata = imgFiles?.map(file => imagesalldata.push(file.location) );
        let imgbodydata = [];
        let imgbodystring = '';
        if (Array.isArray(req.body.images)) {
            imgbodydata = req.body.images.map(link =>  imagesalldata.push(link));
        }
        if (typeof req.body.images === 'string') {
            imgbodystring = imagesalldata.push(req.body.images);
        }
    

       
    const marketing_videosalldata=[];
    const marketing_videosFiles = req.files['marketing_videos'];
        const marketing_videosdata = marketing_videosFiles?.map(file => marketing_videosalldata.push(file.location));
        let marketing_videosbodydata = [];
        let marketing_videosbodydatastring = '';
        if (Array.isArray(req.body.marketing_videos)) {
            marketing_videosbodydata = req.body.marketing_videos.map(link => marketing_videosalldata.push(link));
        }
        if (typeof req.body.marketing_videos === 'string') {
            marketing_videosbodydatastring = marketing_videosalldata.push(req.body.marketing_videos);
        }
    
        // Build project object
        let projectObj = {
            name: name,
            title: title,
            content: content,
            project_link: project_link,
            imgtitle: imgtitle,
            to_date: to_date,
            from_date: from_date,
            images: imagesalldata,
            prjct_img: Projectimagesdata ? Projectimagesdata : req.body.prjct_img,
            marketing_videos: marketing_videosalldata
        };
    
        // Process project details and files as needed
    
        // Here, you can proceed with saving project details and files to your database
    
        // Send response
        const project = await projectModel.updateProjectDetailsById(queryOj, projectObj);
        if (!project) {
            console.log('Project not added in DB, error while adding project');
            return res.status(400).json({ error: "Error while adding project!" });
        }
    
        return res.status(200).json({ message: "Project updated successfully.", project: project });
    }

//  press,basic,media

if (name && title && content && project_link && (prjct_img || req.body.prjct_img)  && !marketing_videos && !req.body.marketing_videos && pressLink && (pressAssts ||req.body.pressAssts || (pressAssts &&  req.body.pressAssts ))  && to_date && from_date && imgtitle && (images || req.body.images || (images && req.body.images))) {
   
    console.log("press,basic,media........");
   
 
    const imagesalldata=[];
        const imgFiles = req.files['images'];
        const imgdata = imgFiles?.map(file => imagesalldata.push(file.location) );
        let imgbodydata = [];
        let imgbodystring = '';
        if (Array.isArray(req.body.images)) {
            imgbodydata = req.body.images.map(link =>  imagesalldata.push(link));
        }
        if (typeof req.body.images === 'string') {
            imgbodystring = imagesalldata.push(req.body.images);
        }
    

        // ---------------------------------------------------------------------
        const pressAsstsalldata=[];
        let pressAsstsdata = "";
        if (req.files['pressAssts']) {
            const pressAsstsFiles = req.files['pressAssts'];
            pressAsstsdata = pressAsstsFiles.map(file => pressAsstsalldata.push(file.location));
        }
    
        let pressAsstsbodydata = [];
        let pressAsstsbodydatastring = '';
        if (Array.isArray(req.body.pressAssts)) {
            pressAsstsbodydata = req.body.pressAssts.map(link => pressAsstsalldata.push(link));
        }
        if (typeof req.body.pressAssts === 'string') {
            pressAsstsbodydatastring = pressAsstsalldata.push(req.body.pressAssts);
        }
    // --------------------------------------------------------------------------------------------------------------
      
  
        // Build project object
        let projectObj = {
            name: name,
            title: title,
            content: content,
            project_link: project_link,
            imgtitle: imgtitle,
            to_date: to_date,
            from_date: from_date,
            pressLink: pressLink,
            pressAssts: pressAsstsalldata,
            images: imagesalldata,
            prjct_img: Projectimagesdata ? Projectimagesdata : req.body.prjct_img,
          
        };
    
        // Process project details and files as needed
    
        // Here, you can proceed with saving project details and files to your database
    
        // Send response
        const project = await projectModel.updateProjectDetailsById(queryOj, projectObj);
        if (!project) {
            console.log('Project not added in DB, error while adding project');
            return res.status(400).json({ error: "Error while adding project!" });
        }
    
        return res.status(200).json({ message: "Project updated successfully.", project: project });
    }

        //  press,basic,market,media

        if (name && title && content && project_link && to_date && from_date && imgtitle && pressLink && (images || req.body.images || (images && req.body.images)) && (marketing_videos || req.body.marketing_videos || (marketing_videos && req.body.marketing_videos)) && (prjct_img || req.body.prjct_img) && (pressAssts || req.body.pressAssts || (pressAssts && req.body.pressAssts))) {

            console.log("press, basic, market, media........");


        const imagesalldata=[];
            const imgFiles = req.files['images'];
            const imgdata = imgFiles?.map(file => imagesalldata.push(file.location) );
            let imgbodydata = [];
            let imgbodystring = '';
            if (Array.isArray(req.body.images)) {
                imgbodydata = req.body.images.map(link =>  imagesalldata.push(link));
            }
            if (typeof req.body.images === 'string') {
                imgbodystring = imagesalldata.push(req.body.images);
            }
        

            // ---------------------------------------------------------------------
            const pressAsstsalldata=[];
            let pressAsstsdata = "";
            if (req.files['pressAssts']) {
                const pressAsstsFiles = req.files['pressAssts'];
                pressAsstsdata = pressAsstsFiles.map(file => pressAsstsalldata.push(file.location));
            }
        
            let pressAsstsbodydata = [];
            let pressAsstsbodydatastring = '';
            if (Array.isArray(req.body.pressAssts)) {
                pressAsstsbodydata = req.body.pressAssts.map(link => pressAsstsalldata.push(link));
            }
            if (typeof req.body.pressAssts === 'string') {
                pressAsstsbodydatastring = pressAsstsalldata.push(req.body.pressAssts);
            }
        // --------------------------------------------------------------------------------------------------------------
          
        const marketing_videosalldata=[];
        const marketing_videosFiles = req.files['marketing_videos'];
            const marketing_videosdata = marketing_videosFiles?.map(file => marketing_videosalldata.push(file.location));
            let marketing_videosbodydata = [];
            let marketing_videosbodydatastring = '';
            if (Array.isArray(req.body.marketing_videos)) {
                marketing_videosbodydata = req.body.marketing_videos.map(link => marketing_videosalldata.push(link));
            }
            if (typeof req.body.marketing_videos === 'string') {
                marketing_videosbodydatastring = marketing_videosalldata.push(req.body.marketing_videos);
            }
        
            // Build project object
            let projectObj = {
                name: name,
                title: title,
                content: content,
                project_link: project_link,
                imgtitle: imgtitle,
                to_date: to_date,
                from_date: from_date,
                pressLink: pressLink,
                pressAssts: pressAsstsalldata,
                images: imagesalldata,
                prjct_img: Projectimagesdata ? Projectimagesdata : req.body.prjct_img,
                marketing_videos: marketing_videosalldata
            };
        
            // Process project details and files as needed
        
            // Here, you can proceed with saving project details and files to your database
        
            // Send response
            const project = await projectModel.updateProjectDetailsById(queryOj, projectObj);
            if (!project) {
                console.log('Project not added in DB, error while adding project');
                return res.status(400).json({ error: "Error while adding project!" });
            }
        
            return res.status(200).json({ message: "Project updated successfully.", project: project });
        }
        

    } catch (err) {
        log.error("failed to update project with error::", err);
        next(err);
    }

},



    deleteProjectById: async (req, res, next) => {
        try {
            let response = {} ;
            const deletedProject = await projectModel.deleteProjectById({ _id: req.params.prjctId });
            if (!deletedProject) {
                log.info('project with given id did not exist in the DB ')
                next(httpErrors(404, { "apiStatus": "Failure", "msg": 'No such project exit' }));
            }
            response.data = deletedProject;
            response.msg = `Project deleted successfully.`;
            return sendResponse.success(res,response);
        } catch (err) {
            log.error("failed to delete project with error::", err);
            next(err);
        }
    }

}