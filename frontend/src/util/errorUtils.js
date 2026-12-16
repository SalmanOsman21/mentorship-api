export const extractErrorMessages=(error)=>{
    if(!error) return null;

    if(error.response?.data){
        const data =error.response.data;

        // handle zod validation{array format}

        if(data.errors && Array.isArray(data.errors)){
            return data.errors.map(err => err.message).join('.');
        }

        // handle single error 

        if(data.message){
            return data.message;
        }

        //handle error field

        if(data.error){
            return data.error
        }

    }

    //handle network request errors

    if(error.response && error.response){
        return'Network Error, please check your connection'
    }

    // fail back to general error

    if(error.message){
        return error.message;
    }

    // complete error managment

    return 'Something went wrong. please try agin'

}

