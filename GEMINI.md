@AGENTS.md

# Danh sách API cần dùng
BASE_API = http://localhost:4000/api

1. Quản lý sinh viên
- GET /students
- GET /students/:id
- POST /students
- PUT /students/:id
- DELETE /students/:id

2. Quản lý môn học theo sinh viên
- GET /students/:student_id/subjects
- GET /students/:student_id/subjects/:subject_id
- POST /students/:student_id/subjects
- PUT /students/:student_id/subjects/:subject_id
- DELETE /students/:student_id/subjects/:subject_id

# Schema 
1. Students
schema "students" do
    field :student_code, :string
    field :full_name, :string
    field :id_number, :string
    field :email, :string
    field :birth_date, :date
    field :gpa, :decimal
    field :is_active, :boolean, default: false

    has_many :subjects, Subject

    timestamps(type: :utc_datetime)
  end

2. Subjects
schema "subjects" do
    field :subject_code, :string
    field :subject_name, :string
    field :process_grade, :decimal
    field :final_grade, :decimal
    field :letter_grade, :string

    belongs_to :student, Student

    timestamps(type: :utc_datetime)
  end

# Zod validation
def changeset(student, attrs) do
    student
    |> cast(attrs, [:student_code, :full_name, :id_number, :email, :birth_date, :gpa, :is_active])
    |> validate_required([:student_code, :full_name, :id_number, :email, :birth_date, :gpa])
    |> validate_length(:student_code, min: 3, max: 10)
    |> validate_format(:id_number, ~r/^[0-9]{12}$/)
    |> validate_format(:email, ~r/^[^\s]+@[^\s]+$/)
    |> validate_number(:gpa, greater_than_or_equal_to: 0, less_than_or_equal_to: 4)
    |> unique_constraint(:student_code)
    |> unique_constraint(:email)
  end

def changeset(subject, attrs) do
    subject
    |> cast(attrs, [
      :subject_code,
      :subject_name,
      :process_grade,
      :final_grade,
      :letter_grade,
      :student_id
    ])
    |> validate_required([
      :subject_code,
      :subject_name,
      :process_grade,
      :final_grade,
      :letter_grade,
      :student_id
    ])
    |> validate_length(:subject_code, min: 4, max: 10)
    |> validate_number(:process_grade, greater_than_or_equal_to: 0, less_than_or_equal_to: 10)
    |> validate_number(:final_grade, greater_than_or_equal_to: 0, less_than_or_equal_to: 10)
    |> validate_inclusion(:letter_grade, @valid_letter_grades)
    |> assoc_constraint(:student)
    |> unique_constraint([:subject_code, :student_id])
  end