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

export interface Blog {
    title: string;
    slug: string;
    shortDescription: string;
    formattedDate: string;
    coverImage: string;
    content: string;
}