

let tasks = [];
let idCounter = 1;



const getTasks = (req, res) => {
    let result = [...tasks];

    
    if (req.query.status) {
        result = result.filter(
            t => t.status.toLowerCase() === req.query.status.toLowerCase()
        );
    }

    if (req.query.sort === 'status') {
        const order = ['To Do', 'In Progress', 'Completed']; 
        result.sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status));
    }

    
    if (req.query.search) {
        const search = req.query.search.toLowerCase();
        result = result.filter(
            t =>
                t.title.toLowerCase().includes(search) ||
                (t.description && t.description.toLowerCase().includes(search))
        );
    }

    
    if (req.query.sort === "title") {
        result.sort((a, b) => a.title.localeCompare(b.title));
    }

    res.json(result);
};


const createTask = (req, res) => {
    const { title, description, status } = req.body;


    if (!title || !status) {
        return res.status(400).json({ message: "Title and status are required" });
    }

    const task = {
        id: idCounter++,
        title,
        description: description || "",
        status
    };
    tasks.push(task);
    res.status(201).json(task);
};


const updateTask = (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    if (!task) return res.status(404).json({ message: "Task not found" });

    const { title, description, status } = req.body;

    if (!title && !description && !status) {
        return res.status(400).json({ message: "Provide at least one field to update" });
    }

    if (title) task.title = title;
    if (description) task.description = description;
    if (status) task.status = status;

    res.json(task);
};


const deleteTask = (req, res) => {
    const initialLength = tasks.length;
    tasks = tasks.filter(t => t.id !== parseInt(req.params.id));

    if (tasks.length === initialLength) {
        return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted" });
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
