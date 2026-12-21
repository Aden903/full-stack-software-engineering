
interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const member: CohortMember = {
    name: "Aden Abdi",
    location: "Kenya",
    goals: [
        "Become a skilled Python programmer",
        "Learn full-stack software engineering",
        "Build real-world software projects"
    ],
    githubUrl: "https://github.com/Aden903"
};

function introduce(member: CohortMember): string {
    return `Hello! My name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
