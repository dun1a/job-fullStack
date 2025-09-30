// adding logic to fetch and delete a single job
import {useState, useEffect} from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const JobPage = ({isAuthenticated}) => {

    const {id} = useParams();
    const [job, setJob] = useState(null)
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem('user'));
    const token = user ? user.token : null;

    const deleteJob = async (id) => {
        try{
            const response = await fetch(`/api/jobs/${id}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${token}`
                }
        });
        if(!response.ok){
            const errorText = await res.text();
            throw new Error('Failed to delete job:', errorText);
        } 
        }catch(err){
            console.error('Error deleting job:', err);
        }
    };

    useEffect(()=> {
        const fetchJob = async () => {
            try{
                const response = await fetch(`/api/jobs/${id}`);
                if(!response.ok) {
                    throw new Error('Network reponse not ok');
                }
                const data = await response.json();
                setJob(data);
            }catch(err){
                setError(err.message);
            }finally {
                setLoading(false);
            }
        }
        fetchJob();
    }, [id]);

    const onDeleteClick = (jobId) => {
        const confirm = window.confirm(
            'Are you sure you want to delete this item?'
        );
        if(!confirm) return;

        deleteJob(jobId);
        navigate('/');
    }

    const onUpdateClick = (jobId) => {
    navigate(`/edit-job/${id}`);
    }

    return(
        <div className='job-preview'>
            {loading ? (
                <p>Loading...</p>   
            ) : error ? (
                <p>{error}</p>
            ) : (
                <>
                <h2>{job.title}</h2>
                <p>Type: {job.type}</p>
                <p>Description: {job.description}</p>
                <p>Company: {job.company.name}</p>
                <p>Email: {job.company.contactEmail}</p>
                <p>Phone: {job.company.contactPhone}</p>

                {isAuthenticated && (
                    <>
                    <button onClick={() => onDeleteClick(job._id)}>Delete</button>
                    <button onClick={()=> onUpdateClick(job._id)}>Update</button>
                    </>
                )}
                </>
            )
        }

        </div>
    )
}


export default JobPage;