import Task from "../models/Task.js";

export const getAllTasks = async(req,res) => {
    try{
        const result = await Task.aggregate([
            {
                $facet: {
                    tasks: [{$sort: {createdAt: -1}}],
                    activeCount: [{$match: {status: "active"}}, {$count: "count"}],
                    completedCount: [{$match: {status: "completed"}}, {$count: "count"}],
                }
            }
        ]);
        const tasks = result[0].tasks;
        const activeCount = result[0].activeCount[0]?.count || 0;
        const completedCount = result[0].completedCount[0]?.count || 0;
        
        res.status(200).json({
            tasks,
            activeCount,
            completedCount
        });
    }
    catch(error){
        console.error("Error when call getAllTasks!");
        res.status(500).json({message: "Error system!"});
    }
};

export const createTask = async(req, res) =>{
    try {
        const {title} = req.body;
        if(!title){
            return res.status(400).json({message: "Title is required!"});
        }
        const new_task = new Task({title});
        await new_task.save();
        res.status(201).json(new_task)
    } catch (error) {
        console.error("Error when call createTask!");
        res.status(500).json({message: "Error system!"});
    }
};

export const updateTask = async(req, res) =>{
    try {
        const {title, status, completedAt} = req.body;
        const updateTask = await Task.findByIdAndUpdate(
            req.params.id,
            {title, status, completedAt},
            {new: true}
        );
        if(!updateTask){
            return res.status(404).json({message: "Task not found!"});
        }
        res.status(200).json(updateTask);

    } catch (error) {
        console.error("Error when call updateTask!");
        res.status(500).json({message: "Error system!"});
    }
};

export const deleteTask = async(req, res) =>{
    try {
        const deleteTask = await Task.findByIdAndDelete(req.params.id);
        if(!deleteTask){
            return res.status(404).json({message: "Task not found!"});
        }
        res.status(200).json({message: "Task deleted successfully!"});
    } catch (error) {
        console.error("Error when call deleteTask!");
        res.status(500).json({message: "Error system!"});
    }
};
