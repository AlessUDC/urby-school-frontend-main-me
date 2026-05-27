import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTenant } from '../context/TenantContext';
import initialClassroomData from '../data/classroom.json';
import academicData from '../data/academic.json';
import ExamBuilder from '../components/classroom/ExamBuilder';
import ExamGradingConsole from '../components/classroom/ExamGradingConsole';
import FilteringToolbar from '../components/classroom/FilteringToolbar';
import CoursesListCards from '../components/classroom/CoursesListCards';
import CourseCardProfile from '../components/classroom/CourseCardProfile';
import CourseSidebarNav from '../components/classroom/CourseSidebarNav';
import ClassroomContentTab from '../components/classroom/ClassroomContentTab';
import ClassroomTasksTab from '../components/classroom/ClassroomTasksTab';
import ClassroomAnnouncementsTab from '../components/classroom/ClassroomAnnouncementsTab';
import VisibilityModal from '../components/classroom/VisibilityModal';
import TaskGradingModal from '../components/classroom/TaskGradingModal';
import {
  AddMaterialModal,
  AddTaskModal,
  AddUnitModal,
  AddWeekModal,
  AddAnnouncementModal,
} from '../components/classroom/AddContentModals';

export const getCourseSlug = (course: { courseName: string, gradeName: string, sectionName: string }) => {
  const name = `${course.courseName}-${course.gradeName}-${course.sectionName}`;
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
};

export interface Submission {
  id: string;
  studentName: string;
  studentId: string;
  submittedDate: string;
  fileName: string;
  grade: number | null;
  status: string;
  feedback: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  visible?: boolean;
  publishDate?: string;
  submissions: Submission[];
}

export interface Material {
  id: string;
  title: string;
  type: string;
  fileSize?: string;
  url?: string;
  visible?: boolean;
  publishDate?: string;
}

export interface ExamQuestion {
  id: string;
  type: 'multiple' | 'written';
  text: string;
  options?: string[];
  correctOptionIndex?: number;
  points: number;
}

export interface ExamAnswer {
  questionId: string;
  selectedOption?: number;
  writtenText?: string;
}

export interface ExamSubmission {
  id: string;
  studentId: string;
  studentName: string;
  submittedDate?: string;
  answers: ExamAnswer[];
  grade: number | null;
  status: 'Pendiente' | 'Calificado' | 'No Entregado';
  feedback?: string;
}

export interface Exam {
  id: string;
  title: string;
  examType: 'physical' | 'digital';
  category: 'parcial' | 'bimestral' | 'practice';
  dueDate: string;
  visible?: boolean;
  publishDate?: string;
  fileUrl?: string;
  questions?: ExamQuestion[];
  submissions: ExamSubmission[];
}

export interface WeeklyBlock {
  id: string;
  name: string;
  visible?: boolean;
  publishDate?: string;
  materials: Material[];
  tasks: Task[];
  exams?: Exam[];
}

export interface Unit {
  id: string;
  name: string;
  visible?: boolean;
  publishDate?: string;
  weeks?: WeeklyBlock[];
}

export interface ClassroomAnnouncement {
  id: string;
  title: string;
  content: string;
  date: string;
  sender: string;
}

export interface ClassroomCourse {
  id: string;
  courseName: string;
  speciality: string;
  gradeName: string;
  sectionName: string;
  teacherName: string;
  units: Unit[];
  announcements?: ClassroomAnnouncement[];
}

const VirtualClassroom: React.FC = () => {
  const { tenantInfo } = useTenant();
  // Setup React state for interactive editing of grades in-memory
  const [coursesData, setCoursesData] = useState<ClassroomCourse[]>(initialClassroomData as ClassroomCourse[]);

  // Filter states
  const [selectedLevel, setSelectedLevel] = useState('secundaria');
  const [selectedGradeId, setSelectedGradeId] = useState('g5');
  const [selectedSectionId, setSelectedSectionId] = useState('s5');

  // Selected active course details workspace
  const { courseSlug } = useParams<{ courseSlug?: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'content' | 'tasks' | 'announcements'>('content');

  // Announcement states
  const [isAddAnnouncementOpen, setIsAddAnnouncementOpen] = useState(false);
  const [newAnnouncement, setNewAnnouncement] = useState({
    title: '',
    content: ''
  });

  // Task grading modal states
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [tempGrade, setTempGrade] = useState('');
  const [tempFeedback, setTempFeedback] = useState('');
  
  // Modals
  const [isGradingModalOpen, setIsGradingModalOpen] = useState(false);
  const [isAddMaterialOpen, setIsAddMaterialOpen] = useState(false);
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [isAddUnitOpen, setIsAddUnitOpen] = useState(false);
  const [isAddWeekOpen, setIsAddWeekOpen] = useState(false);

  // Form states for adding material
  const [newMaterial, setNewMaterial] = useState<{
    title: string;
    type: 'pdf' | 'video' | 'link';
    fileSize: string;
    url: string;
    unitId: string;
    weekId: string;
    publishDate: string;
  }>({
    title: '',
    type: 'pdf',
    fileSize: '1.2 MB',
    url: '',
    unitId: '',
    weekId: '',
    publishDate: ''
  });

  // Form states for adding task
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    dueDate: '',
    unitId: '',
    weekId: '',
    publishDate: ''
  });

  // Form states for adding unit (Bimestre) and week
  const [newUnitName, setNewUnitName] = useState('');
  const [newUnitPublishDate, setNewUnitPublishDate] = useState('');
  const [selectedUnitIdForWeek, setSelectedUnitIdForWeek] = useState('');
  const [newWeekName, setNewWeekName] = useState('');
  const [newWeekPublishDate, setNewWeekPublishDate] = useState('');

  // Exam Management States
  const [activeExamBuilderContext, setActiveExamBuilderContext] = useState<{
    unitId: string;
    weekId: string;
  } | null>(null);
  const [examTypeTab, setExamTypeTab] = useState<'physical' | 'digital'>('physical');
  const [newExamTitle, setNewExamTitle] = useState('');
  const [newExamCategory, setNewExamCategory] = useState<'parcial' | 'bimestral' | 'practice'>('parcial');
  const [newExamDueDate, setNewExamDueDate] = useState('');
  const [newExamPublishDate, setNewExamPublishDate] = useState('');
  const [selectedUnitIdForExam, setSelectedUnitIdForExam] = useState('');
  const [selectedWeekIdForExam, setSelectedWeekIdForExam] = useState('');
  const [newExamQuestions, setNewExamQuestions] = useState<ExamQuestion[]>([]);
  const [editingExamId, setEditingExamId] = useState<string | null>(null);
  const [editingQuestionIndex, setEditingQuestionIndex] = useState<number | null>(null);
  
  // States to add new questions to digital exam builder
  const [questionText, setQuestionText] = useState('');
  const [questionType, setQuestionType] = useState<'multiple' | 'written'>('multiple');
  const [questionOptions, setQuestionOptions] = useState<string[]>(['', '']);
  const [correctOptionIndex, setCorrectOptionIndex] = useState<number>(0);
  const [questionPoints, setQuestionPoints] = useState<number>(5);

  // Grading Exam state
  const [activeExamToGrade, setActiveExamToGrade] = useState<{
    unitId: string;
    weekId: string;
    examId: string;
  } | null>(null);

  // Visibility and publication scheduling edit modal states
  const [visibilityModalTarget, setVisibilityModalTarget] = useState<{
    type: 'unit' | 'week' | 'material' | 'task' | 'exam';
    unitId: string;
    weekId?: string;
    itemId?: string;
    title: string;
    visible: boolean;
    publishDate: string;
  } | null>(null);
  const [visibilityOption, setVisibilityOption] = useState<'visible' | 'hidden' | 'scheduled'>('visible');
  const [tempPublishDate, setTempPublishDate] = useState('');

  // Dropdown options based on academic structure
  const grades = (academicData as any)[selectedLevel] || [];
  const activeGrade = grades.find((g: any) => g.id === selectedGradeId);
  const sections = activeGrade?.sections || [];
  const activeSection = sections.find((s: any) => s.id === selectedSectionId);

  // Filtered courses for the current selection
  const visibleCourses = coursesData.filter(
    c => c.gradeName.toLowerCase() === (activeGrade?.name || '').toLowerCase() &&
         c.sectionName.toLowerCase() === (activeSection?.name || '').toLowerCase()
  );

  const activeCourse = courseSlug
    ? coursesData.find(c => getCourseSlug(c) === courseSlug)
    : null;

  const activeExam = (() => {
    if (!activeCourse || !activeExamToGrade) return null;
    const { unitId, weekId, examId } = activeExamToGrade;
    const unit = activeCourse.units.find(u => u.id === unitId);
    const week = unit?.weeks?.find(w => w.id === weekId);
    return week?.exams?.find(e => e.id === examId) || null;
  })();

  const builderContext = (() => {
    if (!activeCourse || !activeExamBuilderContext) return null;
    const { unitId, weekId } = activeExamBuilderContext;
    const unit = activeCourse.units.find(u => u.id === unitId);
    const week = unit?.weeks?.find(w => w.id === weekId);
    return { unit, week };
  })();

  const handleGradeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCourse || !selectedTask || !selectedSubmission) return;

    const gradeNumber = parseFloat(tempGrade);
    if (isNaN(gradeNumber) || gradeNumber < 0 || gradeNumber > 20) {
      alert("La nota debe estar entre 0 y 20.");
      return;
    }

    // Update in-memory state
    const updatedCourses = coursesData.map(course => {
      if (course.id !== activeCourse.id) return course;
      return {
        ...course,
        units: course.units.map(unit => ({
          ...unit,
          weeks: (unit.weeks || []).map(week => ({
            ...week,
            tasks: week.tasks.map(task => {
              if (task.id !== selectedTask.id) return task;
              return {
                ...task,
                submissions: task.submissions.map(sub => {
                  if (sub.id !== selectedSubmission.id) return sub;
                  return {
                    ...sub,
                    grade: gradeNumber,
                    feedback: tempFeedback,
                    status: 'Calificado'
                  };
                })
              };
            })
          }))
        }))
      };
    });

    setCoursesData(updatedCourses);
    
    // Sincronizar modal
    const updatedTask = updatedCourses
      .find(c => c.id === activeCourse.id)
      ?.units.flatMap(u => u.weeks || []).flatMap(w => w.tasks || [])
      .find(t => t.id === selectedTask.id);
    
    if (updatedTask) {
      setSelectedTask(updatedTask);
    }
    
    setIsGradingModalOpen(false);
    setSelectedSubmission(null);
  };

  const getItemVisibilityStatus = (item: { visible?: boolean; publishDate?: string }): { status: 'hidden' | 'visible' | 'scheduled'; label: string; date?: string } => {
    if (item.visible === false) {
      return { status: 'hidden', label: 'Oculto' };
    }
    if (item.publishDate) {
      const today = new Date().toISOString().split('T')[0];
      if (today < item.publishDate) {
        const parts = item.publishDate.split('-');
        const formattedDate = parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : item.publishDate;
        return { status: 'scheduled', label: `Programado: ${formattedDate}`, date: item.publishDate };
      }
    }
    return { status: 'visible', label: 'Visible' };
  };

  const openVisibilityModal = (
    type: 'unit' | 'week' | 'material' | 'task' | 'exam',
    title: string,
    visible: boolean,
    publishDate: string | undefined,
    unitId: string,
    weekId?: string,
    itemId?: string
  ) => {
    let initialOption: 'visible' | 'hidden' | 'scheduled' = 'visible';
    if (visible === false) {
      initialOption = 'hidden';
    } else if (publishDate) {
      initialOption = 'scheduled';
    }
    setVisibilityOption(initialOption);
    setTempPublishDate(publishDate || '');
    setVisibilityModalTarget({
      type,
      title,
      visible,
      publishDate: publishDate || '',
      unitId,
      weekId,
      itemId
    });
  };

  const handleSaveVisibility = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCourse || !visibilityModalTarget) return;

    const { type, unitId, weekId, itemId } = visibilityModalTarget;
    let isVisible = true;
    let finalPublishDate = '';

    if (visibilityOption === 'hidden') {
      isVisible = false;
    } else if (visibilityOption === 'scheduled') {
      isVisible = true;
      finalPublishDate = tempPublishDate;
    }

    const updatedCourses = coursesData.map(course => {
      if (course.id !== activeCourse.id) return course;
      
      if (type === 'unit') {
        return {
          ...course,
          units: course.units.map(unit => {
            if (unit.id !== unitId) return unit;
            return { ...unit, visible: isVisible, publishDate: finalPublishDate };
          })
        };
      }
      
      if (type === 'week') {
        return {
          ...course,
          units: course.units.map(unit => {
            if (unit.id !== unitId) return unit;
            return {
              ...unit,
              weeks: (unit.weeks || []).map(week => {
                if (week.id !== weekId) return week;
                return { ...week, visible: isVisible, publishDate: finalPublishDate };
              })
            };
          })
        };
      }
      
      if (type === 'material') {
        return {
          ...course,
          units: course.units.map(unit => {
            if (unit.id !== unitId) return unit;
            return {
              ...unit,
              weeks: (unit.weeks || []).map(week => {
                if (week.id !== weekId) return week;
                return {
                  ...week,
                  materials: (week.materials || []).map(mat => {
                    if (mat.id !== itemId) return mat;
                    return { ...mat, visible: isVisible, publishDate: finalPublishDate };
                  })
                };
              })
            };
          })
        };
      }
      
      if (type === 'task') {
        return {
          ...course,
          units: course.units.map(unit => {
            if (unit.id !== unitId) return unit;
            return {
              ...unit,
              weeks: (unit.weeks || []).map(week => {
                if (week.id !== weekId) return week;
                return {
                  ...week,
                  tasks: (week.tasks || []).map(task => {
                    if (task.id !== itemId) return task;
                    return { ...task, visible: isVisible, publishDate: finalPublishDate };
                  })
                };
              })
            };
          })
        };
      }

      if (type === 'exam') {
        return {
          ...course,
          units: course.units.map(unit => {
            if (unit.id !== unitId) return unit;
            return {
              ...unit,
              weeks: (unit.weeks || []).map(week => {
                if (week.id !== weekId) return week;
                return {
                  ...week,
                  exams: (week.exams || []).map(ex => {
                    if (ex.id !== itemId) return ex;
                    return { ...ex, visible: isVisible, publishDate: finalPublishDate };
                  })
                };
              })
            };
          })
        };
      }
      
      return course;
    });

    setCoursesData(updatedCourses);
    setVisibilityModalTarget(null);
  };

  const handleAddUnit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCourse || !newUnitName.trim()) return;

    const updatedCourses = coursesData.map(course => {
      if (course.id !== activeCourse.id) return course;
      return {
        ...course,
        units: [
          ...(course.units || []),
          {
            id: 'u_new_' + Date.now(),
            name: newUnitName.trim(),
            visible: true,
            publishDate: newUnitPublishDate || undefined,
            weeks: []
          }
        ]
      };
    });

    setCoursesData(updatedCourses);
    setIsAddUnitOpen(false);
    setNewUnitName('');
    setNewUnitPublishDate('');
  };

  const handleAddWeek = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCourse || !selectedUnitIdForWeek || !newWeekName.trim()) return;

    const updatedCourses = coursesData.map(course => {
      if (course.id !== activeCourse.id) return course;
      return {
        ...course,
        units: course.units.map(unit => {
          if (unit.id !== selectedUnitIdForWeek) return unit;
          return {
            ...unit,
            weeks: [
              ...(unit.weeks || []),
              {
                id: 'w_new_' + Date.now(),
                name: newWeekName.trim(),
                visible: true,
                publishDate: newWeekPublishDate || undefined,
                materials: [],
                tasks: []
              }
            ]
          };
        })
      };
    });

    setCoursesData(updatedCourses);
    setIsAddWeekOpen(false);
    setNewWeekName('');
    setNewWeekPublishDate('');
    setSelectedUnitIdForWeek('');
  };

  const handleAddMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCourse || !newMaterial.title || !newMaterial.unitId || !newMaterial.weekId) return;

    const updatedCourses = coursesData.map(course => {
      if (course.id !== activeCourse.id) return course;
      return {
        ...course,
        units: course.units.map(unit => {
          if (unit.id !== newMaterial.unitId) return unit;
          return {
            ...unit,
            weeks: (unit.weeks || []).map(week => {
              if (week.id !== newMaterial.weekId) return week;
              return {
                ...week,
                materials: [
                  ...(week.materials || []),
                  {
                    id: 'm_new_' + Date.now(),
                    title: newMaterial.title,
                    type: newMaterial.type,
                    fileSize: newMaterial.type === 'link' ? undefined : newMaterial.fileSize,
                    url: newMaterial.url || '#',
                    visible: true,
                    publishDate: newMaterial.publishDate || undefined
                  }
                ]
              };
            })
          };
        })
      };
    });

    setCoursesData(updatedCourses);
    setIsAddMaterialOpen(false);
    setNewMaterial({ title: '', type: 'pdf', fileSize: '1.2 MB', url: '', unitId: '', weekId: '', publishDate: '' });
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCourse || !newTask.title || !newTask.unitId || !newTask.weekId) return;

    const updatedCourses = coursesData.map(course => {
      if (course.id !== activeCourse.id) return course;
      return {
        ...course,
        units: course.units.map(unit => {
          if (unit.id !== newTask.unitId) return unit;
          return {
            ...unit,
            weeks: (unit.weeks || []).map(week => {
              if (week.id !== newTask.weekId) return week;
              return {
                ...week,
                tasks: [
                  ...(week.tasks || []),
                  {
                    id: 't_new_' + Date.now(),
                    title: newTask.title,
                    description: newTask.description,
                    dueDate: newTask.dueDate || new Date().toISOString().split('T')[0],
                    visible: true,
                    publishDate: newTask.publishDate || undefined,
                    submissions: []
                  }
                ]
              };
            })
          };
        })
      };
    });

    setCoursesData(updatedCourses);
    setIsAddTaskOpen(false);
    setNewTask({ title: '', description: '', dueDate: '', unitId: '', weekId: '', publishDate: '' });
  };

  const handleCloseExamBuilder = () => {
    setActiveExamBuilderContext(null);
    setNewExamTitle('');
    setNewExamCategory('parcial');
    setNewExamDueDate('');
    setNewExamPublishDate('');
    setNewExamQuestions([]);
    setSelectedUnitIdForExam('');
    setSelectedWeekIdForExam('');
    setEditingExamId(null);
    setEditingQuestionIndex(null);
    setQuestionText('');
    setQuestionOptions(['', '']);
    setCorrectOptionIndex(0);
    setQuestionPoints(5);
  };

  const handleStartEditExam = (unitId: string, weekId: string, exam: Exam) => {
    setNewExamTitle(exam.title);
    setNewExamCategory(exam.category);
    setNewExamDueDate(exam.dueDate);
    setNewExamPublishDate(exam.publishDate || '');
    setNewExamQuestions(exam.questions || []);
    setSelectedUnitIdForExam(unitId);
    setSelectedWeekIdForExam(weekId);
    setExamTypeTab(exam.examType);
    setActiveExamToGrade(null);
    setEditingExamId(exam.id);
    setEditingQuestionIndex(null);
    setQuestionText('');
    setQuestionOptions(['', '']);
    setCorrectOptionIndex(0);
    setQuestionPoints(5);
    setActiveExamBuilderContext({ unitId, weekId });
  };

  const handleAddExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCourse || !newExamTitle.trim() || !selectedUnitIdForExam || !selectedWeekIdForExam) return;

    const updatedCourses: ClassroomCourse[] = coursesData.map((course): ClassroomCourse => {
      if (course.id !== activeCourse.id) return course;
      return {
        ...course,
        units: course.units.map((unit): Unit => {
          if (unit.id !== selectedUnitIdForExam) return unit;
          return {
            ...unit,
            weeks: (unit.weeks || []).map((week): WeeklyBlock => {
              if (week.id !== selectedWeekIdForExam) return week;

              let updatedExams: Exam[];
              if (editingExamId) {
                // Edit existing exam
                updatedExams = (week.exams || []).map((ex): Exam => {
                  if (ex.id !== editingExamId) return ex;
                  return {
                    ...ex,
                    title: newExamTitle.trim(),
                    examType: examTypeTab,
                    category: newExamCategory,
                    dueDate: newExamDueDate || new Date().toISOString().split('T')[0],
                    publishDate: newExamPublishDate || undefined,
                    questions: examTypeTab === 'digital' ? newExamQuestions : undefined
                  };
                });
              } else {
                // Add new exam
                const defaultSubmissions: ExamSubmission[] = [
                  { id: 'ex_sub_' + Date.now() + '_1', studentId: '1', studentName: 'Lucía Mendoza', answers: [], grade: null, status: 'Pendiente' },
                  { id: 'ex_sub_' + Date.now() + '_5', studentId: '5', studentName: 'Elena Silva', answers: [], grade: null, status: 'Pendiente' },
                  { id: 'ex_sub_' + Date.now() + '_2', studentId: '2', studentName: 'Carlos Ruiz', answers: [], grade: null, status: 'Pendiente' }
                ];
                const newExamObject: Exam = {
                  id: 'ex_new_' + Date.now(),
                  title: newExamTitle.trim(),
                  examType: examTypeTab,
                  category: newExamCategory,
                  dueDate: newExamDueDate || new Date().toISOString().split('T')[0],
                  visible: true,
                  publishDate: newExamPublishDate || undefined,
                  questions: examTypeTab === 'digital' ? newExamQuestions : undefined,
                  submissions: defaultSubmissions
                };
                updatedExams = [
                  ...(week.exams || []),
                  newExamObject
                ];
              }

              return {
                ...week,
                exams: updatedExams
              };
            })
          };
        })
      };
    });

    setCoursesData(updatedCourses);
    handleCloseExamBuilder();
  };

  const handleAddQuestionToNewExam = () => {
    if (!questionText.trim()) return;
    if (questionType === 'multiple') {
      const validOptions = questionOptions.filter(o => o.trim() !== '');
      if (validOptions.length < 2) {
        alert('Por favor, ingresa al menos 2 alternativas válidas.');
        return;
      }
    }

    if (editingQuestionIndex !== null) {
      // Edit existing question
      const updatedQuestions = [...newExamQuestions];
      updatedQuestions[editingQuestionIndex] = {
        ...updatedQuestions[editingQuestionIndex],
        type: questionType,
        text: questionText.trim(),
        options: questionType === 'multiple' ? questionOptions.filter(o => o.trim() !== '') : undefined,
        correctOptionIndex: questionType === 'multiple' ? correctOptionIndex : undefined,
        points: Number(questionPoints) || 5
      };
      setNewExamQuestions(updatedQuestions);
      setEditingQuestionIndex(null);
    } else {
      // Add new question
      const newQ: ExamQuestion = {
        id: 'q_' + Date.now() + '_' + newExamQuestions.length,
        type: questionType,
        text: questionText.trim(),
        options: questionType === 'multiple' ? questionOptions.filter(o => o.trim() !== '') : undefined,
        correctOptionIndex: questionType === 'multiple' ? correctOptionIndex : undefined,
        points: Number(questionPoints) || 5
      };
      setNewExamQuestions([...newExamQuestions, newQ]);
    }

    setQuestionText('');
    setQuestionOptions(['', '']);
    setCorrectOptionIndex(0);
    setQuestionPoints(5);
  };

  const handleStartEditQuestion = (index: number) => {
    const q = newExamQuestions[index];
    setQuestionText(q.text);
    setQuestionType(q.type);
    if (q.type === 'multiple' && q.options) {
      setQuestionOptions(q.options);
      setCorrectOptionIndex(q.correctOptionIndex ?? 0);
    } else {
      setQuestionOptions(['', '']);
      setCorrectOptionIndex(0);
    }
    setQuestionPoints(q.points);
    setEditingQuestionIndex(index);
  };

  const handleCancelEditQuestion = () => {
    setEditingQuestionIndex(null);
    setQuestionText('');
    setQuestionOptions(['', '']);
    setCorrectOptionIndex(0);
    setQuestionPoints(5);
  };

  const handleRemoveQuestionFromNewExam = (index: number) => {
    setNewExamQuestions(newExamQuestions.filter((_, i) => i !== index));
  };


  const handleSaveExamGrades = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveExamToGrade(null);
  };

  const handleUpdateExamGrade = (studentId: string, gradeValue: string, feedbackValue: string) => {
    if (!activeCourse || !activeExamToGrade) return;
    const { unitId, weekId, examId } = activeExamToGrade;
    const numericGrade = gradeValue === '' ? null : Number(gradeValue);

    const updatedCourses: ClassroomCourse[] = coursesData.map((course): ClassroomCourse => {
      if (course.id !== activeCourse.id) return course;
      return {
        ...course,
        units: course.units.map((unit): Unit => {
          if (unit.id !== unitId) return unit;
          return {
            ...unit,
            weeks: (unit.weeks || []).map((week): WeeklyBlock => {
              if (week.id !== weekId) return week;
              return {
                ...week,
                exams: (week.exams || []).map((ex): Exam => {
                  if (ex.id !== examId) return ex;
                  return {
                    ...ex,
                    submissions: ex.submissions.map((sub): ExamSubmission => {
                      if (sub.studentId !== studentId) return sub;
                      return {
                        ...sub,
                        grade: numericGrade,
                        status: (numericGrade !== null ? 'Calificado' : 'Pendiente') as 'Pendiente' | 'Calificado' | 'No Entregado',
                        feedback: feedbackValue
                      };
                    })
                  };
                })
              };
            })
          };
        })
      };
    });
    setCoursesData(updatedCourses);
  };

  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCourse || !newAnnouncement.title || !newAnnouncement.content) return;

    const updatedCourses = coursesData.map(course => {
      if (course.id !== activeCourse.id) return course;
      return {
        ...course,
        announcements: [
          ...(course.announcements || []),
          {
            id: 'ann_' + Date.now(),
            title: newAnnouncement.title,
            content: newAnnouncement.content,
            date: new Date().toISOString().split('T')[0],
            sender: course.teacherName
          }
        ]
      };
    });

    setCoursesData(updatedCourses);
    setIsAddAnnouncementOpen(false);
    setNewAnnouncement({ title: '', content: '' });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-brand-gray-border pb-5">
        <div>
          <h2 className="text-2xl font-bold text-brand-gray-dark flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-7 h-7 mr-2 text-module-contenido">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
            </svg>
            Aula Virtual / Gestión de Clases
          </h2>
          <p className="text-brand-gray-light text-sm mt-1">Supervisa y administra el temario, recursos didácticos y tareas de cada salón.</p>
        </div>

        {activeCourse && (
          <button
            onClick={() => {
              if (activeExamBuilderContext) {
                handleCloseExamBuilder();
              } else if (activeExamToGrade) {
                setActiveExamToGrade(null);
              } else if (selectedTask) {
                setSelectedTask(null);
              } else {
                navigate('/aula-virtual');
              }
            }}
            className="flex items-center text-sm font-semibold text-brand-blue hover:underline bg-brand-blue/10 px-4 py-2 rounded-lg border border-brand-blue/20"
          >
            {activeExamBuilderContext || activeExamToGrade
              ? '← Volver a Planificación'
              : selectedTask
              ? '← Volver a Tareas'
              : '← Volver a Cursos'}
          </button>
        )}
      </div>

      {/* WORKSPACE MODE: COURSE SELECTION */}
      {!activeCourse ? (
        <div className="space-y-6">
          <FilteringToolbar
            selectedLevel={selectedLevel}
            setSelectedLevel={setSelectedLevel}
            selectedGradeId={selectedGradeId}
            setSelectedGradeId={setSelectedGradeId}
            selectedSectionId={selectedSectionId}
            setSelectedSectionId={setSelectedSectionId}
            grades={grades}
            sections={sections}
            academicData={academicData}
          />

          <CoursesListCards
            visibleCourses={visibleCourses}
            onCourseClick={(course: ClassroomCourse) => {
              navigate(`/aula-virtual/${getCourseSlug(course)}`);
              setActiveTab('content');
            }}
          />
        </div>
      ) : (
        /* WORKSPACE MODE: ACTIVE COURSE DETAILED VIEW */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in slide-in-from-bottom duration-300">
          
          {/* Left Column: Academic Index and Course Profile */}
          <div className="lg:col-span-1 space-y-6">
            <CourseCardProfile activeCourse={activeCourse} />
            <CourseSidebarNav activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>

          {/* Right Column: Tab Workspaces */}
          <div className="lg:col-span-2 space-y-6">

            {activeExamBuilderContext && activeCourse ? (
              <ExamBuilder
                unitName={builderContext?.unit?.name || (tenantInfo.periodType === 'trimestre' ? 'Trimestre' : 'Bimestre')}
                weekName={builderContext?.week?.name || 'Semana'}
                editingExamId={editingExamId}
                editingQuestionIndex={editingQuestionIndex}
                setEditingQuestionIndex={setEditingQuestionIndex}
                examTypeTab={examTypeTab}
                setExamTypeTab={setExamTypeTab}
                newExamTitle={newExamTitle}
                setNewExamTitle={setNewExamTitle}
                newExamCategory={newExamCategory}
                setNewExamCategory={setNewExamCategory}
                newExamDueDate={newExamDueDate}
                setNewExamDueDate={setNewExamDueDate}
                newExamQuestions={newExamQuestions}
                setNewExamQuestions={setNewExamQuestions}
                questionText={questionText}
                setQuestionText={setQuestionText}
                questionType={questionType}
                setQuestionType={setQuestionType}
                questionOptions={questionOptions}
                setQuestionOptions={setQuestionOptions}
                correctOptionIndex={correctOptionIndex}
                setCorrectOptionIndex={setCorrectOptionIndex}
                questionPoints={questionPoints}
                setQuestionPoints={setQuestionPoints}
                onSave={handleAddExam}
                onCancel={handleCloseExamBuilder}
                onAddQuestion={handleAddQuestionToNewExam}
                onStartEditQuestion={handleStartEditQuestion}
                onRemoveQuestion={handleRemoveQuestionFromNewExam}
                onCancelEditQuestion={handleCancelEditQuestion}
              />
            ) : activeExamToGrade && activeCourse && activeExam ? (
              <ExamGradingConsole
                activeExam={activeExam}
                onClose={() => setActiveExamToGrade(null)}
                onUpdateGrade={handleUpdateExamGrade}
                onSave={handleSaveExamGrades}
              />
            ) : (
              <>


            {activeTab === 'content' && activeCourse && (
              <ClassroomContentTab
                activeCourse={activeCourse}
                getItemVisibilityStatus={getItemVisibilityStatus}
                openVisibilityModal={openVisibilityModal}
                setIsAddUnitOpen={setIsAddUnitOpen}
                setSelectedUnitIdForWeek={setSelectedUnitIdForWeek}
                setIsAddWeekOpen={setIsAddWeekOpen}
                setIsAddMaterialOpen={setIsAddMaterialOpen}
                setIsAddTaskOpen={setIsAddTaskOpen}
                setNewMaterial={setNewMaterial}
                setNewTask={setNewTask}
                setNewExamTitle={setNewExamTitle}
                setNewExamCategory={setNewExamCategory}
                setNewExamDueDate={setNewExamDueDate}
                setNewExamPublishDate={setNewExamPublishDate}
                setNewExamQuestions={setNewExamQuestions}
                setSelectedUnitIdForExam={setSelectedUnitIdForExam}
                setSelectedWeekIdForExam={setSelectedWeekIdForExam}
                setExamTypeTab={setExamTypeTab}
                setActiveExamToGrade={setActiveExamToGrade}
                setActiveExamBuilderContext={setActiveExamBuilderContext}
                handleStartEditExam={handleStartEditExam}
                setSelectedTask={setSelectedTask}
                setActiveTab={setActiveTab}
              />
            )}

            {activeTab === 'tasks' && activeCourse && (
              <ClassroomTasksTab
                activeCourse={activeCourse}
                selectedTask={selectedTask}
                setSelectedTask={setSelectedTask}
                setIsAddTaskOpen={setIsAddTaskOpen}
                setActiveTab={setActiveTab}
                setSelectedSubmission={setSelectedSubmission}
                setTempGrade={setTempGrade}
                setTempFeedback={setTempFeedback}
                setIsGradingModalOpen={setIsGradingModalOpen}
              />
            )}

            {activeTab === 'announcements' && activeCourse && (
              <ClassroomAnnouncementsTab
                activeCourse={activeCourse}
                setIsAddAnnouncementOpen={setIsAddAnnouncementOpen}
              />
            )}
              </>
            )}
          </div>
        </div>
      )}

      {/* ========================================================
          MODALES MODULARIZADOS
          ======================================================== */}
      {isGradingModalOpen && selectedSubmission && (
        <TaskGradingModal
          isOpen={isGradingModalOpen}
          onClose={() => setIsGradingModalOpen(false)}
          selectedSubmission={selectedSubmission}
          tempGrade={tempGrade}
          setTempGrade={setTempGrade}
          tempFeedback={tempFeedback}
          setTempFeedback={setTempFeedback}
          onSubmit={handleGradeSubmit}
        />
      )}

      {activeCourse && (
        <>
          <AddMaterialModal
            isOpen={isAddMaterialOpen}
            onClose={() => setIsAddMaterialOpen(false)}
            activeCourse={activeCourse}
            newMaterial={newMaterial}
            setNewMaterial={setNewMaterial}
            onSubmit={handleAddMaterial}
          />

          <AddTaskModal
            isOpen={isAddTaskOpen}
            onClose={() => setIsAddTaskOpen(false)}
            activeCourse={activeCourse}
            newTask={newTask}
            setNewTask={setNewTask}
            onSubmit={handleAddTask}
          />

          <AddUnitModal
            isOpen={isAddUnitOpen}
            onClose={() => setIsAddUnitOpen(false)}
            newUnitName={newUnitName}
            setNewUnitName={setNewUnitName}
            onSubmit={handleAddUnit}
          />

          <AddWeekModal
            isOpen={isAddWeekOpen}
            onClose={() => setIsAddWeekOpen(false)}
            activeCourse={activeCourse}
            selectedUnitIdForWeek={selectedUnitIdForWeek}
            setSelectedUnitIdForWeek={setSelectedUnitIdForWeek}
            newWeekName={newWeekName}
            setNewWeekName={setNewWeekName}
            onSubmit={handleAddWeek}
          />

          <AddAnnouncementModal
            isOpen={isAddAnnouncementOpen}
            onClose={() => setIsAddAnnouncementOpen(false)}
            newAnnouncement={newAnnouncement}
            setNewAnnouncement={setNewAnnouncement}
            onSubmit={handleAddAnnouncement}
          />
        </>
      )}

      {visibilityModalTarget && activeCourse && (
        <VisibilityModal
          isOpen={true}
          onClose={() => setVisibilityModalTarget(null)}
          visibilityModalTarget={visibilityModalTarget}
          visibilityOption={visibilityOption}
          setVisibilityOption={setVisibilityOption}
          tempPublishDate={tempPublishDate}
          setTempPublishDate={setTempPublishDate}
          onSave={handleSaveVisibility}
        />
      )}

    </div>
  );
};

export default VirtualClassroom;
