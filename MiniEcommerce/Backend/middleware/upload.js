import multer from 'multer'
import path from 'path'

const storage=multer.diskStorage({
    destination:function(req,file,cd){
        cd(null,'upload/')
    },
    filename:function(req,file,cd){
        const uniqueName=Date.now()+'-'+file.originalname;
        cd(null,uniqueName)
    },
})
export const upload=multer({storage})