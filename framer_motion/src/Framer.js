import { scale } from 'framer-motion'
import React from 'react'
import { motion } from 'framer-motion';

const Framer = () => {

    const boxVariants = {
        hidden : { opacity: 0, scale: 0.8},
        visible : { opacity: 1, scale: 1},
    };
  return (
    <div style={{textAlign: 'center', marginTop:'50px'}}>
        <motion.div
            initial = {{ opacity:0, y: -50 }}
            animate = {{ opacity:1, y: 0 }}
            transition = {{ duration:0.9 }}
            style={{
                width: '200px',
                height: '200px',
                backgroundColor: 'skyblue',
                margin: '0 auto',
                borderRadius: '10px',
            }}
        >
            <h2 style={{ color:'white', paddingTop:'75px' }}>Hello</h2>
        </motion.div>

        <motion.div
            whileHover={{ scale: 1.1}}
            whileTap={{ scale: 0.9}}
            drag
            style={{
                width: '100px',
                height: '100px',
                backgroundColor: 'coral',
                margin: '20px auto'
            }}
        >
            
        </motion.div>
    </div>
  )
}

export default Framer