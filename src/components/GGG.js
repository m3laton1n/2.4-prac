const GGG = (props) => {
    const n1 = props.num1;
    const n2 = props.num2;
    
    const handleSubmit = () => {
        const sum = n1 + n2;
        alert("Результат: " + sum)
        
    };
    
    return (
        <div>
            <input type="button" value="Вычислить" onClick={handleSubmit} />
            
        </div>
    );
};

export default GGG;