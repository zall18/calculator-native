'use client'

import { useState } from "react";
import ButtonCalc from "./components/ButtonCalc";
import DisplayArea from "./components/DisplayArea";

export default function Home() {

  let [display, setDisplay] = useState("0");

  function onNumberClick(nm) {
    let operator = ["+", "-", "/", "x", "="];

    if(display[0] == "0") {
      if(operator.includes(nm)) {
        setDisplay("0")
      } else {
        setDisplay(nm);
      }
    } else {
      if(operator.includes(nm) && operator.includes(display[display.length - 2]) ) {
        let newDisplay = display.slice(0, -2) + nm + " ";
        setDisplay(newDisplay);
      } else {
        if(operator.includes(nm)) {
          setDisplay(display + " " + nm + " ");
        }else {
          setDisplay(display + nm);
        }

      }
    }
  }

  function onEqualClick() {
    let operator = ['-', '+', '/', 'x'];
    if(!operator.includes(display[display.length - 2])) {  
    let statusLevel = true;
    let equition = display.split(" ");

    
      while(statusLevel) {
        let indexTimes = equition.indexOf("x");
        let indexDivided = equition.indexOf("/");
        if(indexTimes == -1 && indexDivided == -1) {
          statusLevel = false;
          break;
        }

        if((indexTimes < indexDivided || indexDivided == -1) && indexTimes != -1) {
          let indexNum1 = parseFloat(equition[indexTimes - 1]);
          let indexNum2 = parseFloat(equition[indexTimes + 1]);
          let timesResult = indexNum1 * indexNum2;
          equition[indexTimes - 1] = timesResult.toString();
          equition.splice(indexTimes, 2);
          
        } else {
          let indexNum1 = parseFloat(equition[indexDivided - 1]);
          let indexNum2 = parseFloat(equition[indexDivided + 1]);
          let divideResult = indexNum1 / indexNum2;
          equition[indexDivided - 1] = divideResult.toString();
          equition.splice(indexDivided, 2);
          
        }
      }
      let total = parseFloat(equition[0]);
      equition.splice(0, 1);

      for(let i = 0; i < equition.length; i+=2) {
        let operator = equition[i];
        let num2 = parseFloat(equition[i + 1]);
          if(operator == "+") {
            total += num2;
          } else if(operator == "-") {
            total -= num2;
          }
      }

      setDisplay(total.toString());
    }

    
  }


  return (
    <div className="w-auto h-auto m-3">
      <DisplayArea display={display}/>

      <div className="grid grid-cols-4 gap-1 mt-4">
        <ButtonCalc type={"number"} display={"1"} onNumberClick={onNumberClick}/>
        <ButtonCalc type={"number"} display={"2"} onNumberClick={onNumberClick}/>
        <ButtonCalc type={"number"} display={"3"} onNumberClick={onNumberClick}/>
        <ButtonCalc type={"operation"} display={"+"} onNumberClick={onNumberClick}/>
        <ButtonCalc type={"number"} display={"4"} onNumberClick={onNumberClick}/>
        <ButtonCalc type={"number"} display={"5"} onNumberClick={onNumberClick}/>
        <ButtonCalc type={"number"} display={"6"} onNumberClick={onNumberClick}/>
        <ButtonCalc type={"operation"} display={"-"} onNumberClick={onNumberClick}/>
        <ButtonCalc type={"number"} display={"7"} onNumberClick={onNumberClick}/>
        <ButtonCalc type={"number"} display={"8"} onNumberClick={onNumberClick}/>
        <ButtonCalc type={"number"} display={"9"} onNumberClick={onNumberClick}/>
        <ButtonCalc type={"operation"} display={"x"} onNumberClick={onNumberClick}/>
        <ButtonCalc type={"number"} display={"0"} onNumberClick={onNumberClick}/>
        <ButtonCalc type={"equal"} display={"="} onNumberClick={onNumberClick} onEqualClick={onEqualClick}/>
        <ButtonCalc type={"operation"} display={"/"} onNumberClick={onNumberClick}/>
      </div>

    </div>
  );
}
