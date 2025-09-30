// import JobListing from "./JobListing";

// const JobListings = ({job}) => {
//   return (
//     <div className="job-list">
//       <JobListing job={job}/>
//     </div>
//   );
// };
//export default JobListings;

//the above works if the HomePage has the map function down here
import { Link } from "react-router-dom";
import JobListing from "./JobListing";

const JobListings = ({ jobs }) => {
  
  return (
    <div className="job-list">
      {jobs.map((job) => (
        <JobListing key={job.id} job={job} />
      ))}
    </div>
  );
};
export default JobListings;

////////////////////////////////////////////


// for adding a page to get and delete one job
// import { Link } from "react-router-dom";
// // import JobListing from "./JobListing";

// const JobListings = ({ jobs }) => {
  
//   return (
//     <div className="job-list">
//       {jobs.map((job) => (
// // all of this is to display that single job in the page when we choose it
// // we are giving props like in JobListing so that the info of the one job is displayed
//         <div className="job-preview" key={job.id}>
//           <Link to={`/jobs/${job.id}`}>
//             <h2>{job.title}</h2>
//           </Link>
//           <p>Type: {job.type}</p>
//           <p>Company: {job.company.name}</p>
//         </div>
//       ))}
//     </div>  
//   );
// };

// export default JobListings;