import { useState } from 'react';


function Tictoe() {

    let box = new Array(9).fill("");
    let [move, setMove] = useState(Array(9).fill(null));
    let [isX, setIsX] = useState(true);
    let [win, setWin] = useState(null);
    let [isgamerunning, setIsGameRunning] = useState(true);
    let [history, setHistory] = useState([{
        move : "start",
        historyarray:[null,null,null,null,null,null,null,null,null]
    }]);
    let [currentmove,setCurrntmove] = useState(0);

    let handleclick = (index) => {
        if (isgamerunning) {
            if (move[index] != null) return;

            let newarray = move.slice();
            if (isX) {
                newarray[index] = "X";
            } else {
                newarray[index] = "O";
            }

            setMove(newarray);

             console.log("move : ",currentmove);

           let newhistoryaray = history.slice(0,currentmove + 1);
           newhistoryaray.push({
            move:currentmove + 1,
            historyarray:[...newarray]
           })
           console.log("history ",newhistoryaray);

           setHistory(newhistoryaray);
        

           
            setCurrntmove(currentmove+1);
        


            setIsX(!isX);


            let check = checkWin(newarray);
            if (check != null) {
                setWin((c) =>  check)
                setIsGameRunning(!isgamerunning);
            }
        } else {
            console.log("chal")
        }

    }

    function checkWin(newarray) {

        if (newarray[0] && newarray[0] === newarray[1] && newarray[1] === newarray[2]) {
            return `{${newarray[0]} won!}`
        }
        if (newarray[3] && newarray[3] === newarray[4] && newarray[4] === newarray[5]) {
            return `${newarray[3]} won`
        }
        if (newarray[6] && newarray[6] === newarray[7] && newarray[7] === newarray[8]) {
            return `{${newarray[6]} won!}`
        }
        if (newarray[0] && newarray[0] === newarray[3] && newarray[3] === newarray[6]) {
            return `${newarray[3]} won`
        }
        if (newarray[0] && newarray[0] === newarray[1] && newarray[1] === newarray[2]) {
            return `{${newarray[0]} won!}`
        }
        if (newarray[1] && newarray[1] === newarray[4] && newarray[4] === newarray[7]) {
            return `${newarray[1]} won`
        }
        if (newarray[2] && newarray[2] === newarray[5] && newarray[5] === newarray[8]) {
            return `{${newarray[2]} won!}`
        }
        if (newarray[0] && newarray[0] === newarray[4] && newarray[4] === newarray[8]) {
            return `${newarray[0]} won`
        }
        if (newarray[2] && newarray[2] === newarray[4] && newarray[4] === newarray[6]) {
            return `{${newarray[2]} won!}`
        }


        return null;
    }


    let handlerestart = () => {
        setMove(Array(9).fill(null));
        setIsX(true);
        setWin(null);
        setIsGameRunning(true);
        setHistory([{
        move : "start",
        historyarray:[null,null,null,null,null,null,null,null,null]
    }]);
        setCurrntmove(0);
    }


    let handlehistory = (val,index) => {
       console.log("val = " , val);
       console.log("index ",index);
      
        setMove([...val.historyarray]);
        setCurrntmove(index);

    }

   


    return (
        <>

            <h2>Turn of : {isX ? "X" : "O"}</h2>

            <h2>{win && `${isX ? "O":"X"} win`}</h2>



            <div className="flex flex-row gap-4">

                <div className=" mt-4 w-[300px] h-[300px] border border-white grid grid-cols-3 grid-rows-3">



                    {
                        box.map((value, index) => {
                            return (
                                <span key={index} className="border-1 border-gray-500 w-[100px] h-[100px] 
                                                    text-white flex justify-center items-center 
                                                   text-[80px] "
                                    onClick={() => {
                                        handleclick(index);
                                    }}
                                >{move[index]}</span>
                            )

                        })
                    }

                </div>
                <div className="flex flex-col gap-5">
                    {
                        history.map((val, index) => {
                           
                            
                            
                            
                            return (
                                <button key={index} onClick={()=>{
                                    handlehistory(val,index);
                                }}>{index==0?"Game start": val != null ? ` move :  ${val.move}` : ""}</button>

                            )
                        })

                    }
            
                    
                </div>
            </div>


            {
                isgamerunning ? "" : <button className="mt-5 cursor-pointer border border-white" onClick={handlerestart}>Restart Game</button>
            }

        </>
    )
}




export default Tictoe;