//console.log(__dirname);  // current directory path             
//console.log(__filename); // current file path                  
//console.log(require)     // function to import modules        
//console.log(module);     // info about current module         
//console.log(process);    // info about current Node.js process

id = setInterval(() => {
    console.log("Hello, World!!!");
}, 1000);

setTimeout(() => {  
clearInterval(id);
}, 5000);