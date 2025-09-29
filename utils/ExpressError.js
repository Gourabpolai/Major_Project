
class ExpressError extends Error{
    constructor(statuscode,messege){
        super(messege);
        

        this.statuscode = statuscode;
    }
}
module.exports=ExpressError;