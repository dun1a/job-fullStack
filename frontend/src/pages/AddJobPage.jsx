import {useState} from 'react';
import {useNavigate} from 'react-router-dom';

const AddJobPage = () => {

  const [title, setTitle] = useState('');
  const [type, setType] = useState('Full-Time');
  const [description, setDescription] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user'));
  const token = user ? user.token : null;

  const addJob = async (newJob) => {
    try {
      const response = await fetch('/api/jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newJob),
      });
      
      if(response.ok){
        console.log(" Job added successfully!")
        navigate("/")
      }else{
        console.error('Failed to add job');
      }
    }catch(err){
      console.error(err);
      //return false;
    }

  };

  const submitForm = (e) => {
    e.preventDefault();
    console.log('Add job page');

    if(!title || !type || !description || !companyName || !contactEmail || !contactPhone){
      alert('All fields need to be filled');
      return;
    }

      const newJob = {
        title, 
        type,
        description,
        company: {
          name: companyName,
          contactEmail,
          contactPhone
        },
      };
      addJob(newJob);
      // return navigate('/');
    };
  
 return (
    <div className="create">
      <h2>Add a New Job</h2>
      <form onSubmit={submitForm}>
        <label htmlFor="title">Job title:</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <label htmlFor="type">Job type:</label>
        <select
          id="type"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="" disabled>
            Select job type
          </option>
          <option value="Full-Time">Full-Time</option>
          <option value="Part-Time">Part-Time</option>
          <option value="Internship">Internship</option>
        </select>
        <label htmlFor="description">Job Description:</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>
        <label htmlFor="companyName">Company Name:</label>
        <input
          id="companyName"
          type="text"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
        />
        <label htmlFor="contactEmail">Contact Email:</label>
        <input
          id="contactEmail"
          type="email"
          value={contactEmail}
          onChange={(e) => setContactEmail(e.target.value)}
        />
        <label htmlFor="contactPhone">Contact Phone:</label>
        <input
          id="contactPhone"
          type="tel"
          value={contactPhone}
          onChange={(e) => setContactPhone(e.target.value)}
        />
        <button type="submit">Add Job</button>
      </form>
    </div>
  );
};






// const AddJobPage = () => {
  
//   const submitForm = (e) => {
//     e.preventDefault();
//     console.log("submitForm called");
   
//   };

//   return (
//     <div className="create">
//       <h2>Add a New Job</h2>
//       <form onSubmit={submitForm}>
//         <label>Job title:</label>
//         <input
//           type="text"
//           required
//           value=""
//         />
//         <label>Job type:</label>
//         <select >
//           <option value="Full-Time">Full-Time</option>
//           <option value="Part-Time">Part-Time</option>
//           <option value="Remote">Remote</option>
//           <option value="Internship">Internship</option>
//         </select>

//         <label>Job Description:</label>
//         <textarea
//           required
//           value=""

//         ></textarea>
//         <label>Company Name:</label>
//         <input
//           type="text"
//           required
//           value=""
//         />
//         <label>Contact Email:</label>
//         <input
//           type="text"
//           required
//           value=""
//         />
//         <label>Contact Phone:</label>
//         <input
//           type="text"
//           required
//           value=""
//         />
//         <button>Add Job</button>
//       </form>
//     </div>
//   );
// };

export default AddJobPage;
