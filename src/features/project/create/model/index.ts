import API from "@/shared/api";
import { makeAutoObservable } from "mobx";
import { Category } from "../types";

class CreateProjectStore {
  isLoading: boolean = false;
  error: string = "";
  title: string = "";
  description: string = "";
  funding_goal: number | "" = "";
  deadline: string = "";
  about: string = "";
  category_id: string = "";
  language: "uz" | "en" | "ru" = "uz";
  categories: Category[] = [];
  constructor() {
    makeAutoObservable(this);
    console.log("RUN");
    this.getCategories();
    this.setCategoryId = this.setCategoryId.bind(this);
    this.setLanguage = this.setLanguage.bind(this);
    this.setTitle = this.setTitle.bind(this);
    this.setDescription = this.setDescription.bind(this);
    this.setFundingGoal = this.setFundingGoal.bind(this);
    this.setDeadline = this.setDeadline.bind(this);
    this.setAbout = this.setAbout.bind(this);
  }

  getCategories = async () => {
    try {
      const response = await API.get("category/all");
      if (response.status === 200) {
        this.categories = response.data.data;
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error("Error fetching categories: ", error.message);
      } else {
        console.error("Unknown error", error);
      }
    }
  };

  setCategoryId(id: string) {
    this.category_id = id;
  }

  setLanguage(language: "uz" | "en" | "ru") {
    this.language = language;
  }

  setTitle(title: string) {
    this.title = title;
  }

  setDescription(description: string) {
    this.description = description;
  }

  setFundingGoal(value: number) {
    this.funding_goal = value;
  }

  setDeadline(deadline: string) {
    this.deadline = deadline;
  }

  setAbout(about: string) {
    this.about = about;
  }
  // Сброс состояния после создания проекта
  reset() {
    this.category_id = "";
    this.language = "uz";
    this.title = "";
    this.funding_goal = 0;
    this.description = "";
    this.deadline = "";
    this.about = "";
  }
}

export const createProjectStore = new CreateProjectStore();
