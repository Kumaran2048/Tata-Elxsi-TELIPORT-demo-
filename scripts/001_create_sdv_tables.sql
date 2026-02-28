-- Create telemetry_logs table for real-time vehicle telemetry data
CREATE TABLE IF NOT EXISTS public.telemetry_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_id TEXT NOT NULL,
  timestamp TIMESTAMPTZ DEFAULT now(),
  battery_soc FLOAT NOT NULL,
  motor_temp FLOAT NOT NULL,
  tyre_pressure_fl FLOAT NOT NULL,
  tyre_pressure_fr FLOAT NOT NULL,
  tyre_pressure_rl FLOAT NOT NULL,
  tyre_pressure_rr FLOAT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create compliance_reports table for code validation results
CREATE TABLE IF NOT EXISTS public.compliance_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code_id TEXT NOT NULL,
  status TEXT CHECK (status IN ('safe', 'warning', 'alert')) DEFAULT 'safe',
  misra_compliant BOOLEAN DEFAULT true,
  aspice_compliant BOOLEAN DEFAULT true,
  hallucination_detected BOOLEAN DEFAULT false,
  flagged_lines JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create ai_code_generations table for code generation history
CREATE TABLE IF NOT EXISTS public.ai_code_generations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_requirement TEXT NOT NULL,
  generated_code TEXT NOT NULL,
  language TEXT DEFAULT 'cpp',
  timestamp TIMESTAMPTZ DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_telemetry_timestamp ON public.telemetry_logs(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_telemetry_vehicle_id ON public.telemetry_logs(vehicle_id);
CREATE INDEX IF NOT EXISTS idx_compliance_status ON public.compliance_reports(status);
CREATE INDEX IF NOT EXISTS idx_compliance_created ON public.compliance_reports(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_codegen_timestamp ON public.ai_code_generations(timestamp DESC);



-- Insert sample telemetry data for testing
INSERT INTO public.telemetry_logs (vehicle_id, battery_soc, motor_temp, tyre_pressure_fl, tyre_pressure_fr, tyre_pressure_rl, tyre_pressure_rr)
VALUES 
  ('VEHICLE_001', 85.5, 45.2, 32.5, 32.4, 31.8, 31.9),
  ('VEHICLE_001', 84.2, 46.8, 32.4, 32.3, 31.9, 32.0),
  ('VEHICLE_001', 82.9, 48.1, 32.3, 32.2, 32.0, 32.1),
  ('VEHICLE_001', 81.5, 49.5, 32.2, 32.1, 32.1, 32.2);

-- Insert sample compliance report
INSERT INTO public.compliance_reports (code_id, status, misra_compliant, aspice_compliant, hallucination_detected, flagged_lines)
VALUES 
  ('CODE_001', 'safe', true, true, false, '[]'::jsonb),
  ('CODE_002', 'warning', true, false, true, '[12, 15, 23]'::jsonb);

-- Insert sample code generation
INSERT INTO public.ai_code_generations (user_requirement, generated_code, language)
VALUES 
  (
    'Implement regenerative braking logic for EV motor control',
    '// Regenerative Braking Controller\n#include <stdint.h>\n\nfloat calculate_regen_current(float velocity, float brake_force) {\n  const float REGEN_FACTOR = 0.95f;\n  float regen_current = velocity * brake_force * REGEN_FACTOR;\n  return (regen_current > 0) ? regen_current : 0.0f;\n}\n\nvoid apply_regenerative_braking(float motor_speed, float target_decel) {\n  float regen_torque = motor_speed * target_decel;\n  // Apply calculated torque to motor controller\n}',
    'cpp'
  );
