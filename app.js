const fs = require('fs');
const { Command } = require('commander');
const program = new Command();

program
  .name('counter')
  .description('CLI to some JavaScript count words in file')
  .version('0.8.0');

program.command('count')
  .description('Split a string into substrings and display as an array')
  .argument('<file>', 'file to count')
  .action((file) => {
    fs.readFile(file,'utf-8',(err,data)=>{
        if(err){
            console.log(err);
        }
        else{
            let cnt = 1;
            for(let i=0;i<data.length;i++){
                if(data[i] == " "){
                    cnt++;
                }
            }
            const l = data.split('\n').length;
            console.log(`There are ${l} words in the file ${file}.`)
            console.log(`There are ${cnt} words in the file ${file}.`)
        }
    });  

});

program.parse();