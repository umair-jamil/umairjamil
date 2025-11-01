export type Testimonial = {
    imageUrl: string;
    name: string;
    role: string;
    message: string;
    date: string;
};

export type WorkExperience = {
    companyImageUrl: string;
    companyName: string;
    duration: string;
    jobTitle: string;
    experienceMessage: string;
    skills: Array<string>;
}

export type Paper = {
    title: string;
    url: string;
}