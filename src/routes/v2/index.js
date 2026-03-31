const express =require('express')

const router = express.Router()

router.get("/", (req, res)=>{
    res.send({
        message:'Welcome to v2 '
    })
})

module.exports = router;