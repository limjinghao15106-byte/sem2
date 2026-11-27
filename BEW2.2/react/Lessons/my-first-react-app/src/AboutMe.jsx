//                                       inline style need 2 curly bracket, and =(equal) in jsx is :(colon)
const name = "Vanilla faces";
const element = (
  <div className="MyDiv" style={{ padding: 10 }}>
    <h1 id="my-heading">My first XML element</h1>
    <h2>Hi {name}</h2>
  </div>
);

//XML behave like html , but if you want to use multiple line , you have to use brackets
//ID can be declared as per HTML , but others are different
//class -> classname , style -> style ={{styleKey:value}}
//Above is an Example
// You can also add variabls into your XML by just using {}curly brackets

//Another reason why we use XML, is beacuse we can recycle the elements.

const SecondElement = <div>{element}</div>;

const Aboutme = () => {
  return (
    <div>
      <h2>About me</h2>
      <p>Whatsup {name} and I'm a web developer</p>
    </div>
  );
};

export default Aboutme;
