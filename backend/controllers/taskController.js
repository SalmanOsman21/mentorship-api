import Task from "../models/Task.js";

export const createTask= async(req, res, next)=>{
    try {
        const task  = await Task.create({...req.body, createdBy: req.user._id});
        
        res.status(201).json(task)
    } catch (error) {
        
    }
}

export const getMyTask = async (req, res, next) =>{
    try {
        const task = await Task.find({createdBy: req.user._id }).sort({createdAt: -1});
        
        res.json(task)
    } catch (error) {
        next(error)
    }
}

// UPDATE TASK
export const updateTask = async (req, res, next) => {
    try {

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                createdBy: req.user._id
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        next(error);
    }
};


export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};