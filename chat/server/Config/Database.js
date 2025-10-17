import mongoose from 'mongoose';


export const Database = async () => {
  const url= 'mongodb+srv://noorhussainhingoro:o9wxodtDhVnjiRV7@cluster0.mecb0xi.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'
  mongoose.connect(url).then(() => {
    console.log('Db connected ');
  })
   
}