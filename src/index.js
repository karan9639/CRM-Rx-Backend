import { app } from "./app.js";
import { connectDB } from "./database/index.js";

connectDB()
.then(() => {
    const PORT = process.env.PORT || 8000;
    
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`)
    })
    console.log("Database connected !!")
})
.catch((error) => {
    console.log(`Error in connecting to database ${error.message}`)
})
.finally(() => {
    console.log("Database connection attempt finished")
})