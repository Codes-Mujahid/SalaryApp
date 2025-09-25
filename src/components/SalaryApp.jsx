import { useState } from 'react'

const SalaryApp = () => {
  const[formData, setFormData]= useState({name: '', salary: '', profession: ''});
  const[database, setDatabase]= useState([])
  const[editIdx, setEditIdx]= useState(null)
  const[search, setSearch]= useState('')

  function handleChange(e) {
    setFormData((preObj)=> ({...preObj, [e.target.name]: e.target.value}))
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log(formData);

    if(editIdx !== null) {
      let allData=[...database];
      allData[editIdx]= formData
      setDatabase(allData)
      console.log(database);
      setEditIdx(null)
    } else{
        setDatabase((preArr)=>([...preArr, formData]));
    }

    setFormData(()=>({name: '', salary: '', profession: ''}))
  }

  function handleDelete(idx) {
    setDatabase((preArr)=> preArr.filter((el, index)=> idx!==index))
  }

  function handleEdit(idx) {
    setEditIdx(idx)
    console.log(editIdx);
    setFormData(database[idx])
  }

  const searchData=database.filter((el)=>
    el.name.toLowerCase().includes(search.toLowerCase()) ||
    el.salary.toLowerCase().includes(search) ||
    el.profession.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className='mt-12 flex flex-col justify-center items-center'>
        <h1 className='text-3xl font-medium'>Salary App</h1>
        <form onSubmit={handleSubmit} className='flex flex-col mt-6 gap-4 items-center'>
          <input className='border p-2' type="text" name='name' placeholder='Name' value={formData.name} onChange={handleChange} required />
          <input className='border p-2' type="number" name='salary' placeholder='Salary' value={formData.salary} onChange={handleChange} required />
          <input className='border p-2' type="text" name='profession' placeholder='Profession' value={formData.profession} onChange={handleChange} required />
          <button className='border px-4 py-1 cursor-pointer' type="submit">Submit</button>
        </form>

        {/* searchbox */}
        <div className='py-4 flex gap-4'>
          <input className='border px-4' type="text" placeholder='Search database' value={search} onChange={(e)=>setSearch(e.target.value)} />
          <select onChange={(e)=>setSearch(e.target.value)} className='border px-4' name="" id="">
            <option value="">All</option>
            <option value="student">Student</option>
            <option value="doctor">Doctor</option>
            <option value="developer">Developer</option>
            <option value="engineer">Engineer</option>
            <option value="farmer">Farmer</option>
          </select>
        </div>

        {/* rendering data */}
        <div className='mt-8'>
          {searchData.map((el, idx)=> 
              <li className='flex gap-2 items-center mb-4' key={idx}>
                <strong>Name:</strong> {el.name}
                <strong>Salary:</strong> {el.salary}
                <strong>Profession:</strong> {el.profession}
                <button onClick={()=>handleEdit(idx)} className='border cursor-pointer px-4' type="button">Edit</button>
                <button onClick={()=>handleDelete(idx)} className='border cursor-pointer px-4' type="button">Delete</button>
              </li>
            )}
        </div>
    </div>
  )
}
export default SalaryApp