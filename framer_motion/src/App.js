import logo from './logo.svg';
import './App.css';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="App">
       
       <motion.h1>Welcome</motion.h1>
       <motion.button
        initial = {{ opacity:0.6 }}
        whileHover = {{
          scale: 1.2,
          transition: { duration : 1},
        }}
        whileTrap = {{ scale : 0.9 }}
        whileInView = {{ opacity :1 }}
        > click 
       </motion.button>

    </div>
  );
}

export default App;
