export type GradeTier = "Distinction" | "First Class" | "Second Class" | "Pending";

export type StudentEvaluation = {
    name: string;
    rollNo: string;
    innovation: number | null;
    presentation: number | null;
    clarity: number | null;
    total: number | null;
};

export type TeamResult = {
    teamId: string;
    teamName: string;
    projectTitle: string;
    githubRepo: string;
    reviewStatus: string;
    teamAvg: number | null;
    gradeTier: GradeTier;
    members: StudentEvaluation[];
};

export const evaluationMeta = {
    title: "Student Project Evaluation & Review Results",
    subtitle: "Innovation (20 Marks) • Presentation (20 Marks) • Clarity (10 Marks) • Individual Max: 50 Marks",
    totalTeams: 17,
    totalStudents: 38,
    classAverage: 38.3,
    maxIndividualMarks: 50,
    rubric: [
        { key: "innovation", label: "Innovation", max: 20 },
        { key: "presentation", label: "Presentation", max: 20 },
        { key: "clarity", label: "Clarity", max: 10 },
    ] as const,
    sourceSheetUrl: "https://docs.google.com/spreadsheets/d/1NHgGnwj9ZFlOrUbm4e8U95uX2Y-QZXZd3Tlpb-9ephs/edit?gid=0#gid=0",
};

export const studentResultTeams: TeamResult[] = [
    {
        "teamId": "T-01",
        "teamName": "Toystory",
        "projectTitle": "Quiz App",
        "githubRepo": "https://github.com/SaheelMohanty07/SimpleFlightBookingPlacementClass.git",
        "reviewStatus": "Completed",
        "teamAvg": 50.0,
        "gradeTier": "Distinction",
        "members": [
            {
                "name": "Nithyashree",
                "rollNo": "145110635",
                "innovation": 20,
                "presentation": 20,
                "clarity": 10,
                "total": 50
            },
            {
                "name": "R.shakthi",
                "rollNo": "145119835",
                "innovation": 20,
                "presentation": 20,
                "clarity": 10,
                "total": 50
            }
        ]
    },
    {
        "teamId": "T-02",
        "teamName": "Z-axis",
        "projectTitle": "SimpleFlightBooking",
        "githubRepo": "https://github.com/shakthi08-r/project_stellar.git",
        "reviewStatus": "Completed",
        "teamAvg": 48.7,
        "gradeTier": "Distinction",
        "members": [
            {
                "name": "Saheel Mohanty",
                "rollNo": "145111131",
                "innovation": 20,
                "presentation": 20,
                "clarity": 10,
                "total": 50
            },
            {
                "name": "Aarav Malla",
                "rollNo": "145110035",
                "innovation": 20,
                "presentation": 20,
                "clarity": 8,
                "total": 48
            },
            {
                "name": "A Alen Jose",
                "rollNo": "145110025",
                "innovation": 20,
                "presentation": 20,
                "clarity": 8,
                "total": 48
            }
        ]
    },
    {
        "teamId": "T-03",
        "teamName": "Universe-7",
        "projectTitle": "Password Strength Checker",
        "githubRepo": "https://github.com/Varun2065/arithmetic.git",
        "reviewStatus": "Completed",
        "teamAvg": 40.0,
        "gradeTier": "First Class",
        "members": [
            {
                "name": "Varun S",
                "rollNo": "145110910",
                "innovation": 15,
                "presentation": 20,
                "clarity": 10,
                "total": 45
            },
            {
                "name": "Vishnu kumar P",
                "rollNo": "145110983",
                "innovation": 15,
                "presentation": 20,
                "clarity": 10,
                "total": 45
            },
            {
                "name": "akash",
                "rollNo": "145110005",
                "innovation": 15,
                "presentation": 10,
                "clarity": 5,
                "total": 30
            }
        ]
    },
    {
        "teamId": "T-04",
        "teamName": "ATM Code",
        "projectTitle": "ATM",
        "githubRepo": "https://github.com/dvishaldharani-afk/Java-ATM-Management-System.git",
        "reviewStatus": "Completed",
        "teamAvg": 35.0,
        "gradeTier": "Second Class",
        "members": [
            {
                "name": "Vishal D",
                "rollNo": "145110929",
                "innovation": 15,
                "presentation": 15,
                "clarity": 5,
                "total": 35
            },
            {
                "name": "Hemeshwaralingam",
                "rollNo": "145110265",
                "innovation": 15,
                "presentation": 15,
                "clarity": 5,
                "total": 35
            },
            {
                "name": "Jayant Samuel M",
                "rollNo": "145111316",
                "innovation": 15,
                "presentation": 15,
                "clarity": 5,
                "total": 35
            }
        ]
    },
    {
        "teamId": "T-05",
        "teamName": "Power Puff",
        "projectTitle": "Student Grade System",
        "githubRepo": "https://github.com/Nandhana97/placement-java-program-.git",
        "reviewStatus": "Completed",
        "teamAvg": 39.0,
        "gradeTier": "Second Class",
        "members": [
            {
                "name": "R Nandhana Krishnan",
                "rollNo": "145110590",
                "innovation": 15,
                "presentation": 20,
                "clarity": 8,
                "total": 43
            },
            {
                "name": "Anusri Niketha R J",
                "rollNo": "145111004",
                "innovation": 15,
                "presentation": 15,
                "clarity": 5,
                "total": 35
            }
        ]
    },
    {
        "teamId": "T-06",
        "teamName": "Error Not Found",
        "projectTitle": "Toll Management System",
        "githubRepo": "https://github.com/NISHEK-RATNA/Toll-Management-System-Java/blob/main/TollManagementSystem.java",
        "reviewStatus": "Completed",
        "teamAvg": 35.0,
        "gradeTier": "Second Class",
        "members": [
            {
                "name": "Muthu Sriram S",
                "rollNo": "145110599",
                "innovation": 15,
                "presentation": 15,
                "clarity": 5,
                "total": 35
            },
            {
                "name": "Nimmala Nishek Ratna",
                "rollNo": "145110555",
                "innovation": 15,
                "presentation": 15,
                "clarity": 5,
                "total": 35
            }
        ]
    },
    {
        "teamId": "T-07",
        "teamName": "Code Master",
        "projectTitle": "Hotel Reservation Table",
        "githubRepo": "https://github.com/lalithkumar6205-sketch/Hotel-Table-Reservation-Java",
        "reviewStatus": "Completed",
        "teamAvg": 32.5,
        "gradeTier": "Second Class",
        "members": [
            {
                "name": "lalith kumar s",
                "rollNo": "145110423",
                "innovation": 15,
                "presentation": 15,
                "clarity": 5,
                "total": 35
            },
            {
                "name": "Aditya pc",
                "rollNo": "145110054",
                "innovation": 15,
                "presentation": 10,
                "clarity": 5,
                "total": 30
            }
        ]
    },
    {
        "teamId": "T-08",
        "teamName": "Flowers",
        "projectTitle": "food delivery",
        "githubRepo": "https://GitHub.com/suvethinib-del/project.git",
        "reviewStatus": "Completed",
        "teamAvg": 35.0,
        "gradeTier": "Second Class",
        "members": [
            {
                "name": "akshata m",
                "rollNo": "145110011",
                "innovation": 15,
                "presentation": 15,
                "clarity": 5,
                "total": 35
            },
            {
                "name": "suvethini mb",
                "rollNo": "145111262",
                "innovation": 15,
                "presentation": 15,
                "clarity": 5,
                "total": 35
            }
        ]
    },
    {
        "teamId": "T-09",
        "teamName": "Rockstars",
        "projectTitle": "Parking Management System",
        "githubRepo": "https://github.com/sriramk46/Parkings.git",
        "reviewStatus": "Completed",
        "teamAvg": 35.0,
        "gradeTier": "Second Class",
        "members": [
            {
                "name": "sriram k",
                "rollNo": "145110893",
                "innovation": 15,
                "presentation": 15,
                "clarity": 5,
                "total": 35
            },
            {
                "name": "siddharth p",
                "rollNo": "145110805",
                "innovation": 15,
                "presentation": 15,
                "clarity": 5,
                "total": 35
            },
            {
                "name": "pardhu.M",
                "rollNo": "145110659",
                "innovation": 15,
                "presentation": 15,
                "clarity": 5,
                "total": 35
            }
        ]
    },
    {
        "teamId": "T-10",
        "teamName": "Super Kings",
        "projectTitle": "Calculator App",
        "githubRepo": "https://github.com/amanraj7it/calculator.git",
        "reviewStatus": "Completed",
        "teamAvg": 35.0,
        "gradeTier": "Second Class",
        "members": [
            {
                "name": "anishwar b",
                "rollNo": "145110119",
                "innovation": 15,
                "presentation": 15,
                "clarity": 5,
                "total": 35
            },
            {
                "name": "aravind.c",
                "rollNo": "145110110",
                "innovation": 15,
                "presentation": 15,
                "clarity": 5,
                "total": 35
            }
        ]
    },
    {
        "teamId": "T-11",
        "teamName": "Procrastination Coder",
        "projectTitle": "Procrastination Calculator",
        "githubRepo": "https://github.com/dhananjeyana17-max/procastination-calculator",
        "reviewStatus": "Completed",
        "teamAvg": 37.5,
        "gradeTier": "Second Class",
        "members": [
            {
                "name": "dhananjeyan A",
                "rollNo": "145110142",
                "innovation": 15,
                "presentation": 15,
                "clarity": 10,
                "total": 40
            },
            {
                "name": "Gautham",
                "rollNo": "145110192",
                "innovation": 15,
                "presentation": 15,
                "clarity": 5,
                "total": 35
            }
        ]
    },
    {
        "teamId": "T-12",
        "teamName": "Code Craft",
        "projectTitle": "Contact Management System",
        "githubRepo": "https://github.com/mathulega/Placement-.git",
        "reviewStatus": "Completed",
        "teamAvg": 42.5,
        "gradeTier": "First Class",
        "members": [
            {
                "name": "Nivedha E",
                "rollNo": "145110636",
                "innovation": 20,
                "presentation": 20,
                "clarity": 10,
                "total": 50
            },
            {
                "name": "Mathulega",
                "rollNo": "145110533",
                "innovation": 15,
                "presentation": 15,
                "clarity": 5,
                "total": 35
            },
            {
                "name": "gayathri",
                "rollNo": "145111176",
                "innovation": null,
                "presentation": null,
                "clarity": null,
                "total": null
            }
        ]
    },
    {
        "teamId": "T-13",
        "teamName": "Cipher X",
        "projectTitle": "Password Generator",
        "githubRepo": "https://github.com/santhoshh107/Project-Password-Generator",
        "reviewStatus": "Completed",
        "teamAvg": 35.0,
        "gradeTier": "Second Class",
        "members": [
            {
                "name": "Santhosh S",
                "rollNo": "145110740",
                "innovation": 15,
                "presentation": 15,
                "clarity": 5,
                "total": 35
            }
        ]
    },
    {
        "teamId": "T-14",
        "teamName": "The Vertex",
        "projectTitle": "Secretword",
        "githubRepo": "https://github.com/urjitha18-cse/Secret-word-checker-/blob/main/SecretWord.java",
        "reviewStatus": "Completed",
        "teamAvg": 35.0,
        "gradeTier": "Second Class",
        "members": [
            {
                "name": "Urjitha S",
                "rollNo": "145110960",
                "innovation": 15,
                "presentation": 15,
                "clarity": 5,
                "total": 35
            }
        ]
    },
    {
        "teamId": "T-15",
        "teamName": "Unloading",
        "projectTitle": "Cab Service",
        "githubRepo": "https://github.com/revatangeya-vk/Java-Cab-Service-Code",
        "reviewStatus": "Completed",
        "teamAvg": 40.0,
        "gradeTier": "First Class",
        "members": [
            {
                "name": "Y A Reva tangeya",
                "rollNo": "145111050",
                "innovation": 15,
                "presentation": 15,
                "clarity": 5,
                "total": 35
            },
            {
                "name": "atchaya T",
                "rollNo": "145111085",
                "innovation": 20,
                "presentation": 15,
                "clarity": 10,
                "total": 45
            }
        ]
    },
    {
        "teamId": "T-16",
        "teamName": "Lloading",
        "projectTitle": "Canteen Management System",
        "githubRepo": "https://github.com/sahana272008-hub",
        "reviewStatus": "Completed",
        "teamAvg": null,
        "gradeTier": "Pending",
        "members": [
            {
                "name": "sahana r",
                "rollNo": "145111055",
                "innovation": null,
                "presentation": null,
                "clarity": null,
                "total": null
            },
            {
                "name": "megabairavi s s",
                "rollNo": "145111036",
                "innovation": null,
                "presentation": null,
                "clarity": null,
                "total": null
            }
        ]
    },
    {
        "teamId": "T-17",
        "teamName": "Drug Detect",
        "projectTitle": "Drug Detector Robot",
        "githubRepo": "https://github.com/kapil-16/Drug-detector-robot.git",
        "reviewStatus": "Completed",
        "teamAvg": null,
        "gradeTier": "Pending",
        "members": [
            {
                "name": "Nikhil Aravind A P",
                "rollNo": "145110551",
                "innovation": null,
                "presentation": null,
                "clarity": null,
                "total": null
            },
            {
                "name": "kapil jain",
                "rollNo": "145110406",
                "innovation": null,
                "presentation": null,
                "clarity": null,
                "total": null
            },
            {
                "name": "ricky shan",
                "rollNo": "145110673",
                "innovation": null,
                "presentation": null,
                "clarity": null,
                "total": null
            }
        ]
    }
];
