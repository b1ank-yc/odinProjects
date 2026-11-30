import './styles.css';
import treeImage from '../tree.png';
import { greeting } from './greeting.js';


const image = document.createElement('img');
image.src = treeImage;


document.body.appendChild(image);

console.log(greeting);
console.log("also ths");
