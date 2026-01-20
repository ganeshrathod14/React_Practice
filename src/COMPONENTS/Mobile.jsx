

const mobile = () => {
    let a =10
    let b= 3.14
    let person = 
    {
        pname : "ganesh",
        page : 24,
        padd : 'thane'
    }
    let arr = [{
        pname : "ganesh",
        page : 24,
        padd : 'thane'
    },
    {
        pname : "ganesh",
        page : 24,
        padd : 'thane'
    },
    {
        pname : "ganesh",
        page : 24,
        padd : 'thane'
    },
    
];
    return(
        <>
        <h2> This is mobile component </h2>
        <h3> a = { a + 2}</h3>
        <h3> Persone name : {person.pname}</h3>
        <h3> Persone age : {person.page}</h3>
        <h3> Persone adress : {person.padd}</h3>
        {
            arr.map((element)=> <div>
                <h3> name : {element.pname}</h3>
                <h3> adress : {element.padd}</h3>
                <h3> age : {element.page}</h3>
            </div>)
        }
        </>
        
    )
}

export default mobile
