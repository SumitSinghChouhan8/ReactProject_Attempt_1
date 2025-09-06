function Hello(){

  let myName='Sumit';
let msgNo=413;
  let fullName=()=>{
    return 'Sumit Singh Chouhan'
  }
  return <p>
Message: {msgNo} I am your student {fullName()};
  </p>
}
export default Hello;