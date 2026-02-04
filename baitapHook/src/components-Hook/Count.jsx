//Bài này sử dụng useState để tạo một bộ đếm (counter) đơn giản với các nút tăng và đặt lại giá trị.
import { useState } from "react";
function Count(){
    const [count, setCount] = useState(0);
    const handleIncrease = ()=>
    {
        setCount(count +1);
    }
    const handleReset =()=>
    {
        setCount(0);
    };
    return(
        <div>
            <h1>Số hiện tại: {count}</h1>
            <button onClick={handleIncrease}> Increase </button>
            <button onClick={handleReset}>  Reset</button>

        </div>
    )

}
export default Count;