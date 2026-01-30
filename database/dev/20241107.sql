-- START Create table public.files --
CREATE TABLE public.files
(
    id BIGSERIAL PRIMARY KEY,
    url TEXT,
    business_type VARCHAR(100),
    type VARCHAR(100),
    size BIGINT,
    resolution VARCHAR(100),
    field_name VARCHAR(100),
    mimetype VARCHAR(100),
    
    -- START Base Model --
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,
    created_by BIGINT,
    updated_by BIGINT,
    deleted_by BIGINT
    -- END Base Model --
);
-- END Create table public.files --

-- START Create table public.accounts --
CREATE TABLE public.accounts
(
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(100),
    email TEXT UNIQUE,
    password TEXT,
    status VARCHAR(100) DEFAULT 'ACTIVE',
    role VARCHAR(100) NOT NULL,
    
    -- START Base Model --
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,
    created_by BIGINT,
    updated_by BIGINT,
    deleted_by BIGINT
    -- END Base Model --
);
-- END Create table public.accounts --

-- START Create table public.profiles --
CREATE TABLE public.profiles
(
    id BIGSERIAL PRIMARY KEY,
    account_id BIGINT NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),

    -- START Base Model --
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,
    created_by BIGINT,
    updated_by BIGINT,
    deleted_by BIGINT,
    -- END Base Model --
    CONSTRAINT fk_account_id FOREIGN KEY (account_id) REFERENCES public.accounts (id) ON DELETE CASCADE

);
-- END Create table public.profiles --

-- START Create table public.verifications --
CREATE TABLE public.verifications
(
    id BIGSERIAL PRIMARY KEY,
    account_id BIGINT NOT NULL,
    code VARCHAR(64),
    type VARCHAR(256),
    expired_at TIMESTAMPTZ,

    -- START Base Model --
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,
    created_by BIGINT,
    updated_by BIGINT,
    deleted_by BIGINT,
    -- END Base Model --
    CONSTRAINT fk_account_id_accounts_id FOREIGN KEY (account_id) REFERENCES public.accounts (id) ON DELETE CASCADE

);
-- END Create table public.verifications --