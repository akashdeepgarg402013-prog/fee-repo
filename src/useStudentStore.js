import {create} from "zustand";
import {supabase} from "./supabaseClient";
import {toast} from "react-toastify";

export const useStudentStore = create((set) => ({
  students: [],
  getRecords: async () => {
    try {
      const {data, error} = await supabase
      .from("students")
      .select("*")
      .order("id", {ascending: true});
      
      if (error) throw error;
      set({students: data});
    }catch (err) { 
        toast.error(err.message || "Action failed");
    }
    },

    addRecord: async (newRecord) => {
      try {
        const {data, error} = await supabase
          .from("students")
          .insert(newRecord)
          .select()
          .single();

        if (error) throw error;
        set((store) => ({students: [...store.students, data]}));
        toast.success("Record added successfully");
        return true;
      } catch (err) {
        toast.error(err.message || "Action failed");
        return false;
      }
    },

    updatedRecord: async (id, updatedData) => {
      try {
        const {error} = await supabase
          .from("students")
          .update(updatedData)
          .eq("id", id);

        if (error) throw error;
        set((store) => ({
          students: store.students.map((student) =>
            String(student.id) === String(id) ? {...student, ...updatedData} : student
          ),
        }));
        toast.success("Record updated successfully");
        return true;
      } catch (err) {
        toast.error(err.message || "Action failed");
        return false;
      }
    },

    deleteRecord: async (id) => {
      try {
        const {error} = await supabase
          .from("students")
          .delete()
          .eq("id", id);

        if (error) throw error;
        set((store) => ({
            students: store.students.filter((student) => student.id !== id),
        }));
        toast.success("Record deleted successfully");
      } catch (err) {
        toast.error(err.message || "Action failed");
      }     
    }}));