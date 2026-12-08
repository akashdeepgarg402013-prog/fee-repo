import {useState,useEffect} from 'react';
import {useParams,useNavigate} from "react-router-dom";
import {useStudentStore} from "./useStudentStore";

export function Updatedform() {
    const {id} = useParams();
    const navigate = useNavigate();
    const {students,updatedRecord} = useStudentStore();
    const [isLoading,setIsLoading] = useState(false);

    const [formData,setFormData] = useState({
        roll_number : "",
        name : "",
        section : "",
        marks : ""
    });
    useEffect(() => {
        const currentStudent = students.find((s) => String(s.id) === String(id));
        if (currentStudent) {
            setFormData({
                roll_number : currentStudent.roll_number,
                name : currentStudent.name,
                section : currentStudent.section,
                marks : currentStudent.marks
            });
        }   
},[id,students]);

const handleChange = (e) => {
    const {name,value} = e.target;
    setFormData((prev) => ({...prev, [name] : value}));
};

const handleSubmit = async (e) => {
    e.preventDefault();
    const updatedData = {...formData,marks : Number(formData.marks)};

    setIsLoading(true);
    try {
        const success = await updatedRecord(id,updatedData);
        if (success) navigate("/student");
    } finally {
        setIsLoading(false);
    }
};

return (
    <div className="hf fyc p3 bg71" style={{position : "fixed" , top : "0" , left : "0" , width : "100%"}}>
        <h2>Update Record</h2>
        <form onSubmit={handleSubmit} className="bg70 p4 br2" style={{width : "275px"}}>
            <button type="button" onClick={() => navigate("/student")} className="bg31" style={{marginLeft: "auto", display : "block"}}>Cancel</button>
            <div className="form-group">
                <label>Roll Number</label>
                <input type="text" name="roll_number" value={formData.roll_number} onChange={handleChange} required />
            </div>
            <div>
                <lable>Section</lable>
                <input type="text" name="section" value={formData.section} onChange={handleChange} required />
            </div>
            <div>
                <label>Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div>
                <label>Marks</label>
                <input type="number" name="marks" value={formData.marks} onChange={handleChange} required />
            </div>
            <button type="submit" disabled={isLoading} className="bg50 mt2">{isLoading ? "Updating..." : "Update Record"}</button>
        </form>
    </div>
);}
