import JobListings from "../components/JobListings";
import {useEffect, useState} from 'react';

const Home = () => {

  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState(null);

  // useing useEffect to have a side effect when jobs are fetched
  useEffect(()=> {
    // fetching function to get jobs
    const fetchJobs = async () => {
      try{
        // try to get a response from the jobs api from backend
        const response = await fetch('/api/jobs');
        // put the response json from the GET api (which came in json format)
        const data = await response.json();
        // adding data to the job array initialized in the beginning:
        setJobs(data);
      }catch(err){
        setError(err);
        console.error(err)
      }
    }
    // calling the function for it to actually work
    fetchJobs();
    // this ( [] ) activates only once in the beginning
  }, []);

  return (
    <div className="job-list">
      {
        <JobListings jobs={jobs}/>}
    </div>
  );
};

export default Home;
