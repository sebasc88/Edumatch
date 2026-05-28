// Servicio de autenticación local (100% FRONTEND - SIN BACKEND)
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface LocalUser {
  id: string;
  name: string;
  career: string;
  image: string;
  email: string;
  password: string;
  age?: number;
  bio?: string;
  isMentor?: boolean;
  presentation?: string;
  mentorshipAreas?: string[];
  availability?: string;
}

export interface Match {
  userId: string;
  matchedUserId: string;
  timestamp: number;
}

export interface Like {
  userId: string;
  likedUserId: string;
  timestamp: number;
  isLike: boolean;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: number;
}

const USERS_KEY = "@u_mentor_users";
const CURRENT_USER_KEY = "@u_mentor_current_user";
const LIKES_KEY = "@u_mentor_likes";
const MATCHES_KEY = "@u_mentor_matches";
const MESSAGES_KEY = "@u_mentor_messages";

function normalizeEmail(email: string): string {
  return email
    .trim()
    .toLowerCase()
    .replace("@testcom", "@test.com");
}

// +20 Usuarios de demostración realistas
const DEMO_USERS: LocalUser[] = [
  
  {
    id: "0",
    name: "Sebastian Moreno",
    career: "Ingeniería de Sistemas",
    age: 22,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    email: "sebas@test.com",
    password: "123456",
    bio: "Estudiante apasionado por programación y tecnología. Me encanta ayudar a otros a aprender. Creo que la educación es clave para el desarrollo.",
    isMentor: true,
  },
  {
    id: "1",
    name: "Sebastian Moreno",
    career: "Ingeniería de Sistemas",
    age: 22,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    email: "sebitas@test.com",
    password: "123456",
    bio: "Estudiante apasionado por programación y tecnología. Me encanta ayudar a otros a aprender. Creo que la educación es clave para el desarrollo.",
    isMentor: true,
  },
  {
    id: "2",
    name: "Camilo Rodríguez",
    career: "Diseño Gráfico",
    age: 23,
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    email: "camilo@test.com",
    password: "123456",
    bio: "Diseñador gráfico con 3 años de experiencia. Especializándome en diseño UX/UI. Mentor en proyectos de diseño digital.",
    isMentor: true,
  },
  {
    id: "3",
    name: "Sofía López",
    career: "Psicología",
    age: 20,
    image:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&h=400&fit=crop",
    email: "sofia@test.com",
    password: "123456",
    bio: "Estudiante de Psicología con interés en psicología clínica. Me gusta conocer gente y aprender de diferentes perspectivas.",
    isMentor: false,
  },
  {
    id: "4",
    name: "Laura Martínez",
    career: "Ingeniería de Sistemas",
    age: 21,
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    email: "laura@test.com",
    password: "123456",
    bio: "Soy Laura, me encantan los videojuegos y la inteligencia artificial. Siempre estoy buscando colaboradores para proyectos interesantes.",
    isMentor: false,
  },
  {
    id: "5",
    name: "Juan Carlos Pérez",
    career: "Ingeniería Civil",
    age: 24,
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
    email: "juancarlos@test.com",
    password: "123456",
    bio: "Ingeniero civil con experiencia en proyectos de infraestructura. Apasionado por la sostenibilidad y los proyectos verdes.",
    isMentor: false,
  },
  {
    id: "6",
    name: "Daniela Ruiz",
    career: "Comunicación Social",
    age: 21,
    image:
      "https://images.unsplash.com/photo-1517841905240-1629145ac76e?w=400&h=400&fit=crop",
    email: "daniela@test.com",
    password: "123456",
    bio: "Comunicadora social con especialidad en marketing digital. Mentor en redes sociales y estrategia de contenido.",
    isMentor: true,
  },
  {
    id: "7",
    name: "Felipe Castro",
    career: "Ingeniería de Sistemas",
    age: 23,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    email: "felipe@test.com",
    password: "123456",
    bio: "Desarrollador full-stack apasionado por crear soluciones innovadoras. Amante del código limpio y las buenas prácticas.",
    isMentor: false,
  },
  {
    id: "8",
    name: "Marcela Sánchez",
    career: "Economía",
    age: 22,
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    email: "marcela@test.com",
    password: "123456",
    bio: "Economista interesada en finanzas y análisis de datos. Mentor en economía y gestión financiera personal.",
    isMentor: true,
  },
  {
    id: "9",
    name: "Andrés Morales",
    career: "Derecho",
    age: 25,
    image:
      "https://images.unsplash.com/photo-1500595046891-92c3f4c30f86?w=400&h=400&fit=crop",
    email: "andres@test.com",
    password: "123456",
    bio: "Abogado especializado en derecho corporativo. Apasionado por la justicia social y los derechos humanos.",
    isMentor: false,
  },
  {
    id: "10",
    name: "Isabella Romero",
    career: "Medicina",
    age: 23,
    image:
      "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=400&h=400&fit=crop",
    email: "isabella@test.com",
    password: "123456",
    bio: "Estudiante de medicina con vocación hacia la medicina general. Mentor en ciencias de la salud.",
    isMentor: true,
  },
  {
    id: "11",
    name: "Diego Torres",
    career: "Ingeniería Mecánica",
    age: 24,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    email: "diego@test.com",
    password: "123456",
    bio: "Ingeniero mecánico con experiencia en manufactura. Entusiasta de la robótica y la automatización.",
    isMentor: false,
  },
  {
    id: "12",
    name: "Valentina Díaz",
    career: "Arquitectura",
    age: 21,
    image:
      "https://images.unsplash.com/photo-1517843891980-a918a5a60f98?w=400&h=400&fit=crop",
    email: "valentina@test.com",
    password: "123456",
    bio: "Estudiante de arquitectura con pasión por el diseño sostenible. Mentor en diseño y modelado 3D.",
    isMentor: true,
  },
  {
    id: "13",
    name: "Carlos Mendez",
    career: "Ingeniería de Sistemas",
    age: 22,
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
    email: "carlos@test.com",
    password: "123456",
    bio: "Programador autodidacta con interés en desarrollo web. Actualmente aprendiendo React Native.",
    isMentor: false,
  },
  {
    id: "14",
    name: "Paula Fernández",
    career: "Psicología",
    age: 20,
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    email: "paula@test.com",
    password: "123456",
    bio: "Estudiante de psicología interesada en salud mental y bienestar. Mentor en desarrollo personal.",
    isMentor: true,
  },
  {
    id: "15",
    name: "Roberto Silva",
    career: "Ingeniería Ambiental",
    age: 23,
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    email: "roberto@test.com",
    password: "123456",
    bio: "Ambientalista dedicado a proyectos de sostenibilidad. Mentor en ingeniería ambiental.",
    isMentor: true,
  },
  {
    id: "16",
    name: "Alejandra Vargas",
    career: "Nutrición",
    age: 22,
    image:
      "https://images.unsplash.com/photo-1517843891980-a918a5a60f98?w=400&h=400&fit=crop",
    email: "alejandra@test.com",
    password: "123456",
    bio: "Nutricionista apasionada por la salud integral. Amo el deporte y la nutrición saludable.",
    isMentor: false,
  },
  {
    id: "17",
    name: "Javier Álvarez",
    career: "Educación Física",
    age: 21,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    email: "javier@test.com",
    password: "123456",
    bio: "Entrenador personal certificado. Mentor en fitness y entrenamientos. Siempre motivado y energético.",
    isMentor: true,
  },
  {
    id: "18",
    name: "Natalia Herrera",
    career: "Enfermería",
    age: 23,
    image:
      "https://images.unsplash.com/photo-1517841905240-1629145ac76e?w=400&h=400&fit=crop",
    email: "natalia@test.com",
    password: "123456",
    bio: "Enfermera comprometida con la atención al paciente. Mentor en ciencias de la salud.",
    isMentor: true,
  },
  {
    id: "19",
    name: "Martín García",
    career: "Contabilidad",
    age: 24,
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
    email: "martin@test.com",
    password: "123456",
    bio: "Contador con experiencia en auditoría. Apasionado por las finanzas corporativas.",
    isMentor: false,
  },
  {
    id: "20",
    name: "Silvia Moreno",
    career: "Ingeniería de Sistemas",
    age: 22,
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    email: "silvia@test.com",
    password: "123456",
    bio: "Desarrolladora backend con pasión por bases de datos. Mentor en arquitectura de software.",
    isMentor: true,
  },
  {
    id: "21",
    name: "Lucia Reyes",
    career: "Biología",
    age: 20,
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    email: "lucia@test.com",
    password: "123456",
    bio: "Bióloga con especialidad en biología marina. Apasionada por la conservación de ecosistemas.",
    isMentor: false,
  },
  {
    id: "22",
    name: "Sergio Castillo",
    career: "Ingeniería Eléctrica",
    age: 23,
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    email: "sergio@test.com",
    password: "123456",
    bio: "Ingeniero eléctrico con experiencia en sistemas de potencia. Mentor en energías renovables.",
    isMentor: true,
  },
  {
    id: "23",
    name: "Marina López",
    career: "Literatura",
    age: 21,
    image:
      "https://images.unsplash.com/photo-1517843891980-a918a5a60f98?w=400&h=400&fit=crop",
    email: "marina@test.com",
    password: "123456",
    bio: "Escritora y estudiante de literatura. Amante de la lectura y la escritura creativa.",
    isMentor: false,
  },
  {
    id: "24",
    name: "Ricardo Fuentes",
    career: "Filosofía",
    age: 24,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    email: "ricardo@test.com",
    password: "123456",
    bio: "Filósofo interesado en ética y epistemología. Mentor en filosofía y pensamiento crítico.",
    isMentor: true,
  },
  {
    id: "25",
    name: "Cristina Parra",
    career: "Ingeniería Ambiental",
    age: 22,
    image:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&h=400&fit=crop",
    email: "cristina@test.com",
    password: "123456",
    bio: "Ambientalista trabajando en proyectos de gestión de residuos. Mentor en sostenibilidad.",
    isMentor: true,
  },
  {
    id: "26",
    name: "Gabriel Torres",
    career: "Física",
    age: 23,
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
    email: "gabriel@test.com",
    password: "123456",
    bio: "Físico apasionado por la astrofísica y la cosmología. Mentor en ciencias exactas.",
    isMentor: true,
  },
  {
    id: "27",
    name: "Elena García",
    career: "Marketing",
    age: 21,
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    email: "elena@test.com",
    password: "123456",
    bio: "Especialista en marketing digital y growth hacking. Siempre innovando y creando estrategias nuevas.",
    isMentor: false,
  },
  {
    id: "28",
    name: "Oscar Silva",
    career: "Ingeniería Industrial",
    age: 25,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    email: "oscar@test.com",
    password: "123456",
    bio: "Ingeniero industrial con experiencia en optimización de procesos. Mentor en eficiencia operacional.",
    isMentor: true,
  },
  {
    id: "29",
    name: "Victoria Núñez",
    career: "Diseño Industrial",
    age: 22,
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    email: "victoria@test.com",
    password: "123456",
    bio: "Diseñadora industrial innovadora. Apasionada por crear productos que mejoren la vida de las personas.",
    isMentor: false,
  },
  {
    id: "30",
    name: "Lucas Mendoza",
    career: "Ingeniería Civil",
    age: 24,
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    email: "lucas@test.com",
    password: "123456",
    bio: "Ingeniero civil especializado en infraestructuras modernas. Mentor en gestión de proyectos.",
    isMentor: true,
  },
  {
    id: "31",
    name: "Paola Ramos",
    career: "Enfermería",
    age: 21,
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    email: "paola@test.com",
    password: "123456",
  },
  {
    id: "32",
    name: "David Cortés",
    career: "Ingeniería Eléctrica",
    age: 23,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    email: "david@test.com",
    password: "123456",
  },
  {
    id: "33",
    name: "Alicia Vera",
    career: "Psicología",
    age: 22,
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    email: "alicia@test.com",
    password: "123456",
  },
  {
    id: "34",
    name: "Miguel Rojas",
    career: "Administración",
    age: 24,
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
    email: "miguel@test.com",
    password: "123456",
  },
  {
    id: "35",
    name: "Catalina Flores",
    career: "Biología Marina",
    age: 21,
    image:
      "https://images.unsplash.com/photo-1517843891980-a918a5a60f98?w=400&h=400&fit=crop",
    email: "catalina@test.com",
    password: "123456",
  },
  {
    id: "36",
    name: "Fernando López",
    career: "Ingeniería Mecánica",
    age: 25,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    email: "fernando@test.com",
    password: "123456",
  },
  {
    id: "37",
    name: "Beatriz Soto",
    career: "Derecho",
    age: 23,
    image:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&h=400&fit=crop",
    email: "beatriz@test.com",
    password: "123456",
  },
  {
    id: "38",
    name: "Andrés Pino",
    career: "Educación",
    age: 22,
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    email: "andres.p@test.com",
    password: "123456",
  },
  {
    id: "39",
    name: "Roxana Díaz",
    career: "Ingeniería de Sistemas",
    age: 21,
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    email: "roxana@test.com",
    password: "123456",
  },
];

function getMentorshipAreas(user: LocalUser): string[] {
  const career = user.career.toLowerCase();

  if (career.includes("sistemas")) {
    return [
      "React Native",
      "proyectos de programacion",
      "preparacion tecnica",
    ];
  }

  if (career.includes("dise")) {
    return [
      "portafolio",
      "UX/UI",
      "presentacion visual",
    ];
  }

  if (career.includes("psicolog")) {
    return [
      "habitos de estudio",
      "bienestar universitario",
      "investigacion",
    ];
  }

  if (career.includes("medicina") || career.includes("enfermer")) {
    return [
      "ciencias de la salud",
      "organizacion de practicas",
      "tecnicas de estudio",
    ];
  }

  if (career.includes("administr") || career.includes("econom")) {
    return [
      "emprendimiento",
      "finanzas",
      "planeacion de proyectos",
    ];
  }

  return [
    `bases de ${user.career}`,
    "orientacion academica",
    "proyectos universitarios",
  ];
}

function getFirstPersonPresentation(user: LocalUser): string {
  const areas = getMentorshipAreas(user)
    .slice(0, 2)
    .join(" y ");

  if (user.isMentor) {
    return `Hola, soy ${user.name}. Soy de ${user.career} y me gusta acompanar a otros estudiantes con ${areas}. Si hacemos match, puedo ayudarte a organizar ideas, resolver dudas y avanzar con mas confianza.`;
  }

  return `Hola, soy ${user.name}. Estudio ${user.career} y estoy buscando una guia que me ayude a crecer, aprender con mas claridad y conectar con personas que ya tengan experiencia en este camino.`;
}

function enrichUser(user: LocalUser): LocalUser {
  const shouldReplacePresentation =
    !user.presentation ||
    user.presentation.includes(
      "participa en U-Mentor"
    );

  return {
    ...user,
    presentation: shouldReplacePresentation
      ? getFirstPersonPresentation(user)
      : user.presentation,
    mentorshipAreas:
      user.mentorshipAreas ||
      getMentorshipAreas(user),
    availability:
      user.availability ||
      (user.isMentor
        ? "Disponible para orientar por chat y agendar sesiones cortas entre semana."
        : "Disponible para conversar por chat y coordinar apoyo academico."),
  };
}

function mergeDemoUsers(
  storedUsers: LocalUser[]
): LocalUser[] {
  const usersById = new Map(
    storedUsers.map((user) => [user.id, user])
  );
  const emails = new Set(
    storedUsers.map((user) =>
      normalizeEmail(user.email)
    )
  );

  DEMO_USERS.forEach((demoUser) => {
    if (
      !usersById.has(demoUser.id) &&
      !emails.has(normalizeEmail(demoUser.email))
    ) {
      usersById.set(
        demoUser.id,
        enrichUser(demoUser)
      );
    }
  });

  return Array.from(usersById.values()).map((user) =>
    enrichUser({
      ...user,
      email: normalizeEmail(user.email),
    })
  );
}

// Inicializar usuarios
export async function initializeUsers() {
  try {
    const existingUsers = await AsyncStorage.getItem(
      USERS_KEY
    );
    const existingMatches = await AsyncStorage.getItem(
      MATCHES_KEY
    );
    
    if (!existingUsers) {
      await AsyncStorage.setItem(
        USERS_KEY,
        JSON.stringify(DEMO_USERS.map(enrichUser))
      );
    } else {
      const mergedUsers = mergeDemoUsers(
        JSON.parse(existingUsers)
      );

      await AsyncStorage.setItem(
        USERS_KEY,
        JSON.stringify(mergedUsers)
      );
    }

    // Crear matches de prueba para facilitar testing
    if (!existingMatches) {
      const demoMatches: Match[] = [
        {
          userId: "0",
          matchedUserId: "1",
          timestamp: Date.now(),
        },
        {
          userId: "0",
          matchedUserId: "2",
          timestamp: Date.now(),
        },
        {
          userId: "0",
          matchedUserId: "3",
          timestamp: Date.now(),
        },
        {
          userId: "1",
          matchedUserId: "2",
          timestamp: Date.now(),
        },
        {
          userId: "1",
          matchedUserId: "4",
          timestamp: Date.now(),
        },
        {
          userId: "2",
          matchedUserId: "5",
          timestamp: Date.now(),
        },
      ];

      await AsyncStorage.setItem(
        MATCHES_KEY,
        JSON.stringify(demoMatches)
      );

      console.log(
        "✅ Matches de prueba creados"
      );
    }

    // Crear mensajes de prueba para facilitar testing
    const existingMessages = await AsyncStorage.getItem(
      MESSAGES_KEY
    );
    if (!existingMessages) {
      const demoMessages: ChatMessage[] = [
        {
          id: "1",
          senderId: "0",
          receiverId: "1",
          text: "¡Hola Laura! ¿Cómo estás?",
          timestamp: Date.now() - 300000,
        },
        {
          id: "2",
          senderId: "1",
          receiverId: "0",
          text: "¡Hola Sebastian! Todo bien por aquí, ¿y tú?",
          timestamp: Date.now() - 250000,
        },
        {
          id: "3",
          senderId: "0",
          receiverId: "1",
          text: "Muy bien, estudiando para el examen",
          timestamp: Date.now() - 200000,
        },
        {
          id: "4",
          senderId: "1",
          receiverId: "0",
          text: "¡Yo también! ¿De cuál carrera eres?",
          timestamp: Date.now() - 150000,
        },
        {
          id: "5",
          senderId: "0",
          receiverId: "2",
          text: "¿Hola Camilo! Te gustó el partido el fin de semana?",
          timestamp: Date.now() - 400000,
        },
        {
          id: "6",
          senderId: "2",
          receiverId: "0",
          text: "Sí, fue épico 🔥",
          timestamp: Date.now() - 350000,
        },
        {
          id: "7",
          senderId: "0",
          receiverId: "3",
          text: "Hola Sofía, ¿qué tal?",
          timestamp: Date.now() - 100000,
        },
        {
          id: "8",
          senderId: "3",
          receiverId: "0",
          text: "¡Hola! Todo bien, acababa de terminar clases",
          timestamp: Date.now() - 50000,
        },
      ];

      await AsyncStorage.setItem(
        MESSAGES_KEY,
        JSON.stringify(demoMessages)
      );

      console.log(
        "✅ Mensajes de prueba creados"
      );
    }
  } catch (error) {
    console.log(
      "Error inicializando usuarios:",
      error
    );
  }
}

// Obtener todos los usuarios
export async function getAllUsers(): Promise<LocalUser[]> {
  try {
    const users = await AsyncStorage.getItem(
      USERS_KEY
    );
    const parsedUsers: LocalUser[] = users
      ? JSON.parse(users)
      : DEMO_USERS;

    return mergeDemoUsers(parsedUsers);
  } catch (error) {
    console.log(
      "Error obteniendo usuarios:",
      error
    );
    return DEMO_USERS.map(enrichUser);
  }
}

// Obtener usuario por ID
export async function getUserById(
  id: string
): Promise<LocalUser | null> {
  try {
    const users = await getAllUsers();
    return (
      users.find((u) => u.id === id) || null
    );
  } catch (error) {
    console.log("Error obteniendo usuario:", error);
    return null;
  }
}

// Login
export async function login(
  email: string,
  password: string
): Promise<LocalUser | null> {
  try {
    const normalizedEmail = normalizeEmail(email);
    const users = await getAllUsers();
    const user = users.find(
      (u) =>
        normalizeEmail(u.email) ===
          normalizedEmail &&
        u.password === password
    );

    if (user) {
      await AsyncStorage.setItem(
        CURRENT_USER_KEY,
        JSON.stringify(user)
      );
      return user;
    }

    return null;
  } catch (error) {
    console.log("Error en login:", error);
    return null;
  }
}

// Registro con validaciones mejoradas
export async function register(
  name: string,
  career: string,
  image: string,
  email: string,
  password: string,
  age?: number
): Promise<LocalUser | null> {
  try {
    const normalizedEmail = normalizeEmail(email);

    // Validaciones
    if (name.trim().length < 3) {
      throw new Error(
        "El nombre debe tener al menos 3 caracteres"
      );
    }

    if (career.trim().length < 3) {
      throw new Error(
        "La carrera debe tener al menos 3 caracteres"
      );
    }

    if (
      !normalizedEmail.match(
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      )
    ) {
      throw new Error(
        "Email inválido"
      );
    }

    if (password.length < 6) {
      throw new Error(
        "La contraseña debe tener al menos 6 caracteres"
      );
    }

    if (age && (age < 16 || age > 80)) {
      throw new Error(
        "La edad debe estar entre 16 y 80 años"
      );
    }

    const users = await getAllUsers();

    if (
      users.some(
        (u) =>
          normalizeEmail(u.email) ===
          normalizedEmail
      )
    ) {
      throw new Error(
        "El email ya está registrado"
      );
    }

    const newUser: LocalUser = {
      id: Date.now().toString(),
      name: name.trim(),
      career: career.trim(),
      image:
        image ||
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
      email: normalizedEmail,
      password,
      age,
      isMentor: false,
    };

    users.push(enrichUser(newUser));

    await AsyncStorage.setItem(
      USERS_KEY,
      JSON.stringify(users)
    );

    await AsyncStorage.setItem(
      CURRENT_USER_KEY,
      JSON.stringify(enrichUser(newUser))
    );

    return enrichUser(newUser);
  } catch (error) {
    console.log("Error en registro:", error);
    throw error;
  }
}

// Obtener usuario actual
export async function getCurrentUser(): Promise<LocalUser | null> {
  try {
    const user = await AsyncStorage.getItem(
      CURRENT_USER_KEY
    );
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.log(
      "Error obteniendo usuario actual:",
      error
    );
    return null;
  }
}

// Logout
export async function logout(): Promise<void> {
  try {
    await AsyncStorage.removeItem(
      CURRENT_USER_KEY
    );
  } catch (error) {
    console.log("Error en logout:", error);
  }
}

// Actualizar usuario (perfil)
export async function updateUser(
  userId: string,
  updates: Partial<LocalUser>
): Promise<LocalUser | null> {
  try {
    const users = await getAllUsers();
    
    const userIndex = users.findIndex(
      (u) => u.id === userId
    );
    
    if (userIndex === -1) {
      throw new Error("Usuario no encontrado");
    }

    // Actualizar usuario en la lista
    const updatedUser = {
      ...users[userIndex],
      ...updates,
      id: users[userIndex].id, // Evitar cambiar el ID
    };

    users[userIndex] = updatedUser;

    // Guardar en AsyncStorage
    await AsyncStorage.setItem(
      USERS_KEY,
      JSON.stringify(users)
    );

    // Actualizar usuario actual si es el mismo
    const currentUser = await getCurrentUser();
    if (currentUser?.id === userId) {
      await AsyncStorage.setItem(
        CURRENT_USER_KEY,
        JSON.stringify(updatedUser)
      );
    }

    return updatedUser;
  } catch (error) {
    console.log("Error actualizando usuario:", error);
    throw error;
  }
}

// ===== SISTEMA DE LIKES/DISLIKES =====

// Guardar like/dislike
export async function saveLike(
  userId: string,
  likedUserId: string,
  isLike: boolean
): Promise<void> {
  try {
    const likes = await AsyncStorage.getItem(
      LIKES_KEY
    );
    const likesArray: Like[] = likes
      ? JSON.parse(likes)
      : [];

    // Remover like anterior si existe
    const filteredLikes =
      likesArray.filter(
        (l) =>
          !(
            l.userId === userId &&
            l.likedUserId === likedUserId
          )
      );

    // Agregar nuevo like
    filteredLikes.push({
      userId,
      likedUserId,
      timestamp: Date.now(),
      isLike,
    });

    await AsyncStorage.setItem(
      LIKES_KEY,
      JSON.stringify(filteredLikes)
    );

    // Verificar si es un match
    if (isLike) {
      await checkMatch(userId, likedUserId);
    }
  } catch (error) {
    console.log("Error guardando like:", error);
  }
}

// Verificar si hay match
async function checkMatch(
  userId: string,
  likedUserId: string
): Promise<void> {
  try {
    const likes = await AsyncStorage.getItem(
      LIKES_KEY
    );
    const likesArray: Like[] = likes
      ? JSON.parse(likes)
      : [];

    // Verificar si likedUserId también dio like a userId
    const mutualLike = likesArray.find(
      (l) =>
        l.userId === likedUserId &&
        l.likedUserId === userId &&
        l.isLike === true
    );

    if (mutualLike) {
      const matches = await AsyncStorage.getItem(
        MATCHES_KEY
      );
      const matchesArray: Match[] = matches
        ? JSON.parse(matches)
        : [];

      const matchExists =
        matchesArray.find(
          (m) =>
            (m.userId === userId &&
              m.matchedUserId ===
                likedUserId) ||
            (m.userId === likedUserId &&
              m.matchedUserId === userId)
        );

      if (!matchExists) {
        matchesArray.push({
          userId,
          matchedUserId: likedUserId,
          timestamp: Date.now(),
        });

        await AsyncStorage.setItem(
          MATCHES_KEY,
          JSON.stringify(matchesArray)
        );
      }
    }
  } catch (error) {
    console.log(
      "Error verificando match:",
      error
    );
  }
}

// Obtener likes del usuario
export async function getUserLikes(
  userId: string
): Promise<Like[]> {
  try {
    const likes = await AsyncStorage.getItem(
      LIKES_KEY
    );
    const likesArray: Like[] = likes
      ? JSON.parse(likes)
      : [];

    return likesArray.filter(
      (l) => l.userId === userId
    );
  } catch (error) {
    console.log("Error obteniendo likes:", error);
    return [];
  }
}

// Obtener matches del usuario
export async function getUserMatches(
  userId: string
): Promise<LocalUser[]> {
  try {
    const matches = await AsyncStorage.getItem(
      MATCHES_KEY
    );
    const matchesArray: Match[] = matches
      ? JSON.parse(matches)
      : [];

    const userMatches = matchesArray.filter(
      (m) =>
        m.userId === userId ||
        m.matchedUserId === userId
    );

    const matchedUserIds = userMatches.map(
      (m) =>
        m.userId === userId
          ? m.matchedUserId
          : m.userId
    );

    const users = await getAllUsers();

    return users.filter((u) =>
      matchedUserIds.includes(u.id)
    );
  } catch (error) {
    console.log(
      "Error obteniendo matches:",
      error
    );
    return [];
  }
}

// Verificar si ya hizo swipe en usuario
export async function hasSwipedUser(
  userId: string,
  targetUserId: string
): Promise<boolean> {
  try {
    const likes = await getUserLikes(userId);
    return likes.some(
      (l) => l.likedUserId === targetUserId
    );
  } catch (error) {
    console.log("Error verificando swipe:", error);
    return false;
  }
}

// ===== SISTEMA DE CHAT SIMULADO =====

// Enviar mensaje
export async function sendMessage(
  senderId: string,
  receiverId: string,
  text: string
): Promise<ChatMessage> {
  try {
    const messages = await AsyncStorage.getItem(
      MESSAGES_KEY
    );
    const messagesArray: ChatMessage[] =
      messages ? JSON.parse(messages) : [];

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      senderId,
      receiverId,
      text: text.trim(),
      timestamp: Date.now(),
    };

    messagesArray.push(newMessage);

    await AsyncStorage.setItem(
      MESSAGES_KEY,
      JSON.stringify(messagesArray)
    );

    return newMessage;
  } catch (error) {
    console.log("Error enviando mensaje:", error);
    throw error;
  }
}

// Obtener mensajes de una conversación
export async function getConversation(
  userId: string,
  otherUserId: string
): Promise<ChatMessage[]> {
  try {
    const messages = await AsyncStorage.getItem(
      MESSAGES_KEY
    );
    const messagesArray: ChatMessage[] =
      messages ? JSON.parse(messages) : [];

    return messagesArray.filter(
      (m) =>
        (m.senderId === userId &&
          m.receiverId === otherUserId) ||
        (m.senderId === otherUserId &&
          m.receiverId === userId)
    );
  } catch (error) {
    console.log(
      "Error obteniendo conversación:",
      error
    );
    return [];
  }
}

// Obtener último mensaje de cada match
export async function getLastMessages(
  userId: string
): Promise<{
  matchedUserId: string;
  lastMessage: ChatMessage | null;
}[]> {
  try {
    const matches = await getUserMatches(userId);
    const messages = await AsyncStorage.getItem(
      MESSAGES_KEY
    );
    const messagesArray: ChatMessage[] =
      messages ? JSON.parse(messages) : [];

    return matches.map((match) => {
      const conversation = messagesArray.filter(
        (m) =>
          (m.senderId === userId &&
            m.receiverId === match.id) ||
          (m.senderId === match.id &&
            m.receiverId === userId)
      );

      const lastMessage =
        conversation.length > 0
          ? conversation[
              conversation.length - 1
            ]
          : null;

      return {
        matchedUserId: match.id,
        lastMessage,
      };
    });
  } catch (error) {
    console.log(
      "Error obteniendo últimos mensajes:",
      error
    );
    return [];
  }
}
