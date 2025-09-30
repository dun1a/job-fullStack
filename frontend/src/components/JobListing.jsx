import { Link } from "react-router-dom";
const JobListing = ({job}) => {
  return (
    <div className="job-preview">
      {/* this makes it so that every singe job comes 
      with its id so when a job is clicked the id activates 
      and it takes us to the page displaying the single job's 
      information */}
      <Link to={`/jobs/${job.id}`}>
        <h2>{job.title}</h2>
      </Link>
      <p>Type: {job.type}</p>
      <p>Description: {job.description}</p>
      <p>Company: {job.company.name} </p>
    </div>
  );
};

export default JobListing;
