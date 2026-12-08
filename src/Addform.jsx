import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {useStudentStore} from "./useStudentStore";

export default function Addform() {
    const navigate = useNavigate();
    const addRecord = useStudentStore((store) => store.addRecord);
    const [isLoading,setIsLoading] = useState(false);
    const [formData,setFormData] = useState({
        roll_number: "",
        name: "",
        section: "",
        marks: ""
    });

    const handleChange = (e) => {
        const {name,value} = e.target;
        setFormData((prev) => ({...prev, [name]: value}));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const success = await addRecord({
                ...formData,
                marks: Number(formData.marks)
            });
            if (success) navigate("/student");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="hf fyc p3 bg71">
            <h2>Add Record</h2>
            <form onSubmit={handleSubmit} className="bg70 p4 br2" style={{width: "275px"}}>
                <button type="button" onClick={() => navigate("/student")} className="bg31" style={{marginLeft: "auto", display: "block"}}>Cancel</button>
                <div>
                    <label htmlFor="roll_number">Roll Number</label>
                    <input id="roll_number" type="text" name="roll_number" value={formData.roll_number} onChange={handleChange} required />
                </div>
                <div>
                    <label htmlFor="section">Section</label>
                    <input id="section" type="text" name="section" value={formData.section} onChange={handleChange} required />
                </div>
                <div>
                    <label htmlFor="name">Name</label>
                    <input id="name" type="text" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div>
                    <label htmlFor="marks">Marks</label>
                    <input id="marks" type="number" name="marks" value={formData.marks} onChange={handleChange} required />
                </div>
                <button type="submit" disabled={isLoading} className="bg50 mt2">
                    {isLoading ? "Adding..." : "Add Record"}
                </button>
            </form>
        </div>
    );
}
