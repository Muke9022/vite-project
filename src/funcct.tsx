import { useEffect, useState } from "react";






const IsEven=(arr)=>{
    let str=arr.toString();

    return str===str.split("").reverse().join("");
      
}

console.log(IsEven(101))

export default IsEven;
