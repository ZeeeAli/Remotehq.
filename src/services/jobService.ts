import {
   collection,
   getDocs,
   addDoc,
   query,
   orderBy,
   where,
   limit,
   QuerySnapshot,
   Timestamp,
} from "firebase/firestore";
import type { DocumentData } from "firebase/firestore";
import { db } from "../config/firebase";

export interface Job {
   id: string;
   title: string;
   company: string;
   location: string;
   type: string;
   salary: string;
   tags: string[];
   postedDate: string;
   logo: string;
   featured: boolean;
   website: string;
   description?: string;
   requirements?: string[];
   benefits?: string[];
   category?: string;
   createdAt?: Timestamp | Date;
}

const JOBS_COLLECTION = "jobs";

// Get all jobs
export const getAllJobs = async (): Promise<Job[]> => {
   try {
      const jobsRef = collection(db, JOBS_COLLECTION);
      const q = query(jobsRef, orderBy("createdAt", "desc"));
      const querySnapshot: QuerySnapshot<DocumentData> = await getDocs(q);

      return querySnapshot.docs.map((doc) => ({
         id: doc.id,
         ...doc.data(),
      })) as Job[];
   } catch (error: unknown) {
      const errorMessage =
         error instanceof Error ? error.message : "Failed to fetch jobs";
      console.error("Error fetching jobs:", errorMessage);
      return [];
   }
};

// Get featured jobs
export const getFeaturedJobs = async (): Promise<Job[]> => {
   try {
      const jobsRef = collection(db, JOBS_COLLECTION);
      const q = query(
         jobsRef,
         where("featured", "==", true),
         orderBy("createdAt", "desc"),
         limit(6)
      );
      const querySnapshot = await getDocs(q);

      return querySnapshot.docs.map((doc) => ({
         id: doc.id,
         ...doc.data(),
      })) as Job[];
   } catch (error: unknown) {
      const errorMessage =
         error instanceof Error
            ? error.message
            : "Failed to fetch featured jobs";
      console.error("Error fetching featured jobs:", errorMessage);
      return [];
   }
};

// Get recent jobs
export const getRecentJobs = async (
   limitCount: number = 10
): Promise<Job[]> => {
   try {
      const jobsRef = collection(db, JOBS_COLLECTION);
      const q = query(jobsRef, orderBy("createdAt", "desc"), limit(limitCount));
      const querySnapshot = await getDocs(q);

      return querySnapshot.docs.map((doc) => ({
         id: doc.id,
         ...doc.data(),
      })) as Job[];
   } catch (error: unknown) {
      const errorMessage =
         error instanceof Error ? error.message : "Failed to fetch recent jobs";
      console.error("Error fetching recent jobs:", errorMessage);
      return [];
   }
};

// Add a new job
export const addJob = async (
   jobData: Omit<Job, "id" | "createdAt">
): Promise<string | null> => {
   try {
      const jobsRef = collection(db, JOBS_COLLECTION);
      const docRef = await addDoc(jobsRef, {
         ...jobData,
         createdAt: new Date(),
      });
      return docRef.id;
   } catch (error: unknown) {
      const errorMessage =
         error instanceof Error ? error.message : "Failed to add job";
      console.error("Error adding job:", errorMessage);
      return null;
   }
};

// Search jobs by title, company, or tags
export const searchJobs = async (searchTerm: string): Promise<Job[]> => {
   try {
      const jobsRef = collection(db, JOBS_COLLECTION);
      const querySnapshot = await getDocs(jobsRef);

      const searchTermLower = searchTerm.toLowerCase();

      const jobs: Job[] = querySnapshot.docs.map((doc) => ({
         id: doc.id,
         ...doc.data(),
      })) as Job[];

      return jobs.filter(
         (job) =>
            job.title?.toLowerCase().includes(searchTermLower) ||
            job.company?.toLowerCase().includes(searchTermLower) ||
            job.tags?.some((tag: string) =>
               tag.toLowerCase().includes(searchTermLower)
            )
      );
   } catch (error: unknown) {
      const errorMessage =
         error instanceof Error ? error.message : "Failed to search jobs";
      console.error("Error searching jobs:", errorMessage);
      return [];
   }
};
