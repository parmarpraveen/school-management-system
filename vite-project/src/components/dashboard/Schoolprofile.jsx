import React, { useRef, useState } from 'react'
import supabase from '../../utils/supabase';
import LoadingSpinner from '../LoadingSpinner';

function Schoolprofile({user_id}) {
    const [loading,setLoading] = useState();
    const obj = useRef({});
    async function handleSubmit(e){
        e.preventDefault();
        if(!obj.current.name || !obj.current.adress || !obj.current.phonenumber || !user_id){
            alert('Please fill all fields');
            return;
        }
        setLoading(true);
        const {error} = await supabase.from('schools').insert({...obj.current,user:user_id});
        if(error) console.log('Error inserting school data',error);
        console.log(obj);
        setLoading(false);
    }
  return (
    <div>
        {
            loading && <LoadingSpinner/>
        }
        <h1>School Profile</h1>
        <form action="" onSubmit={handleSubmit}>
        <label>School Name:</label>
        <input type="text" name="schoolName" required onChange={(e)=>{obj.current.name=e.target.value}} />
        <br />
        <label>Address:</label>
        <input type="text" name="address" required onChange={(e)=>{obj.current.adress = e.target.value}}/>
        <br />
        <label>Phone Number:</label>
        <input type="tel" name="phoneNumber" required onChange={(e)=>{obj.current.phonenumber = e.target.value}}/>
        <br />
        <button type="submit">Submit</button>
        </form>
    </div>
  )
}

export default Schoolprofile