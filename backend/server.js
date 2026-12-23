import express from "express";//MODULE.JS or is k type pakge json m ja k module kro phla common ho g y is liakio k error ay g or asa n kia or y yha synchronous kam krta h is lia...

const app = express();

app.use(express.static("dist"));//yha static folder k lia use kia gya h jo frontend m dist folder h or yha static files k lia use kia gya h

// app.get("/", (req, res) => {
//   res.send("Server is running!");
// });

//get a list of 5  jokes 

app.get("/api/jokes", (req, res) => {
    const jokes = [
        {
            id: 1,
            joke: "Why did the scarecrow win an award? Because he was outstanding in his field!",
            content: "Why did the scarecrow win an award? Because he was outstanding in his field!"
        },
        {
            id: 2,
            joke: "Why don't scientists trust atoms? Because they make up everything!",
            content: "Why don't scientists trust atoms? Because they make up everything!"
        },
        {
            id: 3,
            joke: "Why did the bicycle fall over? Because it was two-tired!",
            content: "Why did the bicycle fall over? Because it was two-tired!"
        },
        {
            id: 4,
            joke: "Why did the tomato turn red? Because it saw the salad dressing!",
            content: "Why did the tomato turn red? Because it saw the salad dressing!"
        },
    ];
    res.send(jokes);
});


const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on port  http://localhost:${port}`);
  }
); 