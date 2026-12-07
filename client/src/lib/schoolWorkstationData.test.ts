import { describe, expect, it } from "vitest";
import { GUIDED_PATHS, SCHOOL_MANUALS, WORKSTATION_RECIPES } from "./schoolWorkstationData";
import { translations } from "./i18n";
import {
  formatSchoolWorkstationText,
  getSchoolWorkstationCopy,
  SCHOOL_WORKSTATION_COPY,
} from "./schoolWorkstationCopy";
import { getSchoolManualLessonContent, getSchoolManualMetadata } from "./schoolManualLessonLocalization";
import { SCHOOL_MANUAL_CURRICULUM } from "./schoolManualCurriculum";

describe("school workstation data", () => {
  it("includes broad practical learning areas", () => {
    const categories = new Set(WORKSTATION_RECIPES.map((recipe) => recipe.category));
    expect(categories).toContain("Frontend");
    expect(categories).toContain("Data Analysis");
    expect(categories).toContain("Database");
  });

  it("provides sequential lesson steps for every recipe", () => {
    for (const recipe of WORKSTATION_RECIPES) {
      expect(recipe.lessonSteps.length).toBeGreaterThan(2);
      expect(recipe.lessonSteps.every((step) => step.title && step.explanation)).toBe(true);
    }
  });

  it("contains at least 60 practical recipes", () => {
    expect(WORKSTATION_RECIPES.length).toBeGreaterThanOrEqual(60);
  });

  it("uses only recipe ids that exist in every guided path", () => {
    const ids = new Set(WORKSTATION_RECIPES.map((recipe) => recipe.id));
    for (const path of GUIDED_PATHS) {
      expect(path.steps.every((step) => ids.has(step))).toBe(true);
    }
  });

  it("covers every practical section in the supplied language manuals", () => {
    expect(SCHOOL_MANUALS.length).toBeGreaterThanOrEqual(28);
    const lessonCount = SCHOOL_MANUALS.reduce((total, manual) => total + manual.lessons.length, 0);
    expect(lessonCount).toBeGreaterThanOrEqual(250);

    for (const manual of SCHOOL_MANUALS) {
      expect(manual.lessons.length).toBeGreaterThan(5);
      expect(manual.lessons.every((lesson) =>
        lesson.section && lesson.title && lesson.material && lesson.exercise.length > 20,
      )).toBe(true);
      expect(manual.lessons.every((lesson) => !/MODULO\s+\d+\s*:/i.test(lesson.exercise))).toBe(true);
    }
  });

  it("provides complete workstation copy for every supported language", () => {
    expect(Object.keys(SCHOOL_WORKSTATION_COPY).sort()).toEqual(Object.keys(translations).sort());

    for (const copy of Object.values(SCHOOL_WORKSTATION_COPY)) {
      for (const [key, value] of Object.entries(copy)) {
        if (key === "studySteps") {
          expect(value).toHaveLength(3);
          expect(value.every((step) => step.trim().length > 0)).toBe(true);
        } else {
          expect(typeof value).toBe("string");
          expect(value.trim().length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("interpolates localized labels and falls back for an unknown language", () => {
    expect(formatSchoolWorkstationText(SCHOOL_WORKSTATION_COPY.en.progress, { done: 2, total: 5 }))
      .toBe("2 / 5 topics completed");
    expect(getSchoolWorkstationCopy("unsupported")).toBe(SCHOOL_WORKSTATION_COPY.en);
  });

  it("provides English Assembly lessons while preserving their code examples", () => {
    const sourceLessons = SCHOOL_MANUAL_CURRICULUM.assembly;
    const englishManual = getSchoolManualMetadata("en", "assembly", {
      title: "Assembly x86-64",
      summary: "Italian fallback",
    });

    expect(englishManual.title).toBe("x86-64 Assembly");
    expect(englishManual.summary).toContain("registers");
    expect(sourceLessons).toHaveLength(7);

    const codeStarts = [
      "\nsection .data",
      "\nxor rax, rax",
      "\nmov rax, 100",
      "\nmov rax, 15",
      "\npush rbp",
      "\n; Funzione:",
      "\n; Scrittura su stdout",
    ];

    sourceLessons.forEach((source, index) => {
      const localized = getSchoolManualLessonContent("en", "assembly", source.section, source);
      const codeStart = source.material.indexOf(codeStarts[index]);

      expect(localized.title !== source.title || localized.exercise !== source.exercise).toBe(true);
      expect(localized.material).not.toBe(source.material);
      expect(codeStart).toBeGreaterThan(0);
      expect(localized.material.endsWith(source.material.slice(codeStart))).toBe(true);
    });
  });

  it("provides Spanish Assembly lessons while preserving their code examples", () => {
    const sourceLessons = SCHOOL_MANUAL_CURRICULUM.assembly;
    const spanishManual = getSchoolManualMetadata("es", "assembly", {
      title: "Assembly x86-64",
      summary: "Italian fallback",
    });
    const codeStarts = [
      "\nsection .data",
      "\nxor rax, rax",
      "\nmov rax, 100",
      "\nmov rax, 15",
      "\npush rbp",
      "\n; Funzione:",
      "\n; Scrittura su stdout",
    ];

    expect(spanishManual.title).toBe("Ensamblador x86-64");
    expect(spanishManual.summary).toContain("registros");
    sourceLessons.forEach((source, index) => {
      const localized = getSchoolManualLessonContent("es", "assembly", source.section, source);
      const codeStart = source.material.indexOf(codeStarts[index]);

      expect(localized.title !== source.title || localized.exercise !== source.exercise).toBe(true);
      expect(codeStart).toBeGreaterThan(0);
      expect(localized.material.endsWith(source.material.slice(codeStart))).toBe(true);
    });
  });

  it("provides Spanish Bash lessons while preserving their code examples", () => {
    const sourceLessons = SCHOOL_MANUAL_CURRICULUM.bash;
    const codeStarts = [
      "#!/usr/bin/env bash",
      "oggi=$(",
      "if [[ $#",
      "percorso=",
      "servizi=(",
      "tmp_file=$(",
      "cat << 'EOF'",
      "# Estrai IP unici",
    ];

    sourceLessons.forEach((source, index) => {
      const localized = getSchoolManualLessonContent("es", "bash", source.section, source);
      const codeStart = source.material.indexOf(`\n${codeStarts[index]}`);

      expect(localized.title !== source.title || localized.exercise !== source.exercise).toBe(true);
      expect(codeStart).toBeGreaterThan(0);
      expect(localized.material.endsWith(source.material.slice(codeStart))).toBe(true);
    });
  });

  it("provides Spanish C lessons while preserving their code examples", () => {
    const sourceLessons = SCHOOL_MANUAL_CURRICULUM.c;
    const codeStarts = [
      "#include <stdio.h>",
      "char nome[50];",
      "for (int i =",
      "#include <string.h>",
      "void scambia",
      "#include <stdlib.h>",
      "typedef enum",
      "FILE *fp =",
    ];

    sourceLessons.forEach((source, index) => {
      const localized = getSchoolManualLessonContent("es", "c", source.section, source);
      const codeStart = source.material.indexOf(`\n${codeStarts[index]}`);

      expect(localized.title !== source.title || localized.exercise !== source.exercise).toBe(true);
      expect(codeStart).toBeGreaterThan(0);
      expect(localized.material.endsWith(source.material.slice(codeStart))).toBe(true);
    });
  });

  it("provides Spanish C++ lessons while preserving their code examples", () => {
    const sourceLessons = SCHOOL_MANUAL_CURRICULUM.cpp;
    const codeStarts = [
      "#include <tuple>",
      "#include <iostream>",
      "#include <memory>",
      "#include <vector>",
      "#include <vector>",
      "class Forma",
      "#include <concepts>",
    ];

    sourceLessons.forEach((source, index) => {
      const localized = getSchoolManualLessonContent("es", "cpp", source.section, source);
      const codeStart = source.material.indexOf(`\n${codeStarts[index]}`);

      expect(localized.title !== source.title || localized.exercise !== source.exercise).toBe(true);
      expect(codeStart).toBeGreaterThan(0);
      expect(localized.material.endsWith(source.material.slice(codeStart))).toBe(true);
    });
  });

  it("provides Spanish C# lessons while preserving their code examples", () => {
    const sourceLessons = SCHOOL_MANUAL_CURRICULUM.csharp;
    const codeStarts = [
      "decimal prezzo",
      "string utente",
      "int temperatura",
      "List<string> citta",
      "public interface INotificabile",
      "public record Utente",
      "var numeri =",
      "public static class StringExtensions",
      "public async Task<string>",
    ];

    sourceLessons.forEach((source, index) => {
      const localized = getSchoolManualLessonContent("es", "csharp", source.section, source);
      const codeStart = source.material.indexOf(`\n${codeStarts[index]}`);

      expect(localized.title !== source.title || localized.exercise !== source.exercise).toBe(true);
      expect(codeStart).toBeGreaterThan(0);
      expect(localized.material.endsWith(source.material.slice(codeStart))).toBe(true);
    });
  });

  it("provides Spanish CSS lessons while preserving their code examples", () => {
    const sourceLessons = SCHOOL_MANUAL_CURRICULUM.css;
    const codeStarts = [
      "nav > ul li a[href^=\"https\"]",
      "tr:nth-child(even)",
      ".badge::before",
      "/* Specificità",
      "html {",
      ".sidebar-layout",
      ":root {",
      "*, *::before",
      ".glass-card",
      ".troncato",
      ".navbar {",
      ".navbar-flex",
      ".griglia-prodotti",
      ".thumb {",
      ".card-hover {",
      "@keyframes pulse",
    ];

    sourceLessons.forEach((source, index) => {
      const localized = getSchoolManualLessonContent("es", "css", source.section, source);
      const codeStart = source.material.indexOf(`\n${codeStarts[index]}`);

      expect(localized.title !== source.title || localized.exercise !== source.exercise).toBe(true);
      expect(codeStart).toBeGreaterThan(0);
      expect(localized.material.endsWith(source.material.slice(codeStart))).toBe(true);
    });
  });

  it("provides Spanish HTML lessons while preserving their code examples", () => {
    const sourceLessons = SCHOOL_MANUAL_CURRICULUM.html;
    const codeStarts = [
      "<!DOCTYPE html>",
      "<head>",
      "<header>",
      "<main>",
      "<div class=\"card\">",
      "<h2>Offerta",
      "<p>Premi",
      "<blockquote cite=",
      "<a href=\"#sezione",
      "<ol type=",
      "<table>",
      "<form action=",
      "<input type=\"email\"",
      "<select name=",
      "<figure>",
      "<video controls",
      "<details open>",
      "<svg width=",
    ];

    sourceLessons.forEach((source, index) => {
      const localized = getSchoolManualLessonContent("es", "html", source.section, source);
      const codeStart = source.material.indexOf(`\n${codeStarts[index]}`);

      expect(localized.title !== source.title || localized.exercise !== source.exercise).toBe(true);
      expect(codeStart).toBeGreaterThan(0);
      expect(localized.material.endsWith(source.material.slice(codeStart))).toBe(true);
    });
  });

  it.each([
    ["dart", ["const double iva", "(double lat, double lon)", "bool includeAdmin", "double calcolaTotale", "mixin Loggable", "Future<String> scaricaProfilo"]],
    ["elixir", ["{:ok, risultato}", "testo_pulito =", "with {:ok, dati}", "defmodule Matematica", "defmodule Ordine", "pid = spawn", "defmodule Contatore"]],
    ["go", ["package main", "if n :=", "numeri :=", "func dividi", "type Pagabile", "import \"errors\"", "import \"sync\""]],
    ["haskell", ["somma ::", "numeri =", "lunghezzaLista ::", "moltiplicaPer ::", "data Forma", "dividiSicura ::", "main :: IO ()"]],
    ["java", ["int intero =", "String s1 =", "String giorno =", "int[] numeri", "public class Conto", "interface Pagabile", "public record Punto", "List<String> nomi", "var numeri =", "java.util.Optional<String>", "try (var scanner", "import java.nio.file.*;"]],
    ["javascript", ["const PI =", "const utente =", "const codice =", "const frutti =", "const somma =", "const prodotti =", "const user =", "const unici =", "class ContoBancario", "function dividi(", "async function caricaDati", "const lista =", "// math.js"]],
    ["julia", ["x = 5", "voto = 88", "v = [1.0", "config = (host", "area(r::Float64)", "struct Punto{T<:Real}"]],
    ["kotlin", ["const val MAX_TENTATIVI", "val email: String?", "val voto = 28", "fun String.isEmailValida", "data class Config", "data class Prodotto", "val numeri = listOf", "inline fun <reified T>"]],
    ["lua", ["local nome =", "local voto =", "local frutti =", "local function min_max", "local Conto =", "local function rischiosa"]],
    ["perl", ["use v5.38;", "use v5.38;", "use v5.38;", "use v5.38;", "use v5.38;", "use v5.38;"]],
    ["php", ["<?php", "$nome =", "$testo =", "$codice =", "$listino =", "$utenti =", "function calcolaSconto", "trait Timestampable", "enum StatoOrdine", "session_start();", "$dati ="]],
    ["powershell", ["[string]$nome", "$stato =", "Get-Process |", "$lista =", "$codice =", "function Get-PrezzoIvato", "try {", "$dati ="]],
    ["r", ["voti <-", "df <-", "punti <-", "normalizza <-", "library(dplyr)", "modello <-", "library(ggplot2)"]],
    ["ruby", ["TASSA_IVA =", "eta =", "risposta =", "numeri =", "def esegui_con_log", "module Tracciabile", "def dividi("]],
    ["rust", ["const MAX_PUNTI", "fn calcola_lunghezza", "let numero =", "#[derive(Debug, Clone)]", "enum Messaggio", "fn dividi(", "use std::collections::HashMap;", "use std::sync::mpsc;"]],
    ["scala", ["val linguaggio", "val numero =", "val numeri =", "def applicaTassa", "case class Utente", "trait Formattabile", "import scala.util"]],
    ["solidity", ["// SPDX-License-Identifier: MIT", "enum Stato", "uint256 private tasso", "error NonAutorizzato", "interface IERC20Minimo", "mapping(address => uint256) public saldi"]],
    ["sql", ["CREATE TABLE categorie", "ALTER TABLE prodotti", "INSERT INTO categorie", "SELECT DISTINCT", "SELECT nome,", "SELECT categoria_id", "SELECT p.nome", "SELECT email", "WITH vendite_top", "SELECT nome, categoria_id", "BEGIN;"]],
    ["swift", ["let linguaggio =", "func saluta(", "let punto =", "let stringhe =", "func applicaSconto", "struct Rettangolo", "protocol Descrivibile", "enum ErroreValidazione"]],
    ["typescript", ["let dato:", "const numeri:", "const RUOLI =", "interface Identificabile", "function formatta", "type Esito =", "interface Salvabile", "interface ConLunghezza", "const palette =", "interface Articolo", "type Nullable"]],
    ["python", ["a =", "importo =", "if (n :=", "s =", "raw =", "punti =", "evento =", "for idx,", "parole =", "record =", "s1, s2 =", "d1 =", "matrice =", "def crea_utente", "from functools import reduce", "from functools import wraps", "class Conto:", "from abc import", "from dataclasses", "class SaldoInsufficienteError", "import json", "import re, asyncio"]],
  ])("provides Spanish %s lessons while preserving code examples", (manualId, codeStarts) => {
    const sourceLessons = SCHOOL_MANUAL_CURRICULUM[manualId as keyof typeof SCHOOL_MANUAL_CURRICULUM];
    const metadata = getSchoolManualMetadata("es", manualId, {
      title: manualId,
      summary: "Source summary",
    });

    expect(sourceLessons).toHaveLength(codeStarts.length);
    expect(metadata.title).not.toBe(manualId);
    sourceLessons.forEach((source, index) => {
      const localized = getSchoolManualLessonContent("es", manualId, source.section, source);
      const codeStart = source.material.indexOf(`\n${codeStarts[index]}`);

      expect(localized.title !== source.title || localized.exercise !== source.exercise).toBe(true);
      expect(codeStart).toBeGreaterThan(0);
      expect(localized.material.endsWith(source.material.slice(codeStart))).toBe(true);
    });
  });

  it("provides Spanish translations for all 257 lessons across the curriculum", () => {
    let translatedLessons = 0;
    for (const [manualId, lessons] of Object.entries(SCHOOL_MANUAL_CURRICULUM)) {
      for (const source of lessons) {
        const localized = getSchoolManualLessonContent("es", manualId, source.section, source);
        if (localized.material !== source.material) translatedLessons += 1;
      }
    }

    expect(translatedLessons).toBe(257);
  });

  it.each([
    ["assembly", ["section .data", "xor rax, rax", "mov rax, 100", "mov rax, 15", "push rbp", "; Funzione:", "; Scrittura su stdout"]],
    ["bash", ["#!/usr/bin/env bash", "oggi=$(", "if [[ $#", "percorso=", "servizi=(", "tmp_file=$(", "cat << 'EOF'", "# Estrai IP unici"]],
    ["c", ["#include <stdio.h>", "char nome[50];", "for (int i = 1;", "#include <string.h>", "void scambia(", "#include <stdlib.h>", "typedef enum { STATO_OK", "FILE *fp = fopen"]],
    ["cpp", ["#include <tuple>", "#include <iostream>", "#include <memory>", "#include <vector>", "#include <vector>", "class Forma {", "#include <concepts>"]],
  ])("provides French %s lessons while preserving code examples", (manualId, codeStarts) => {
    const sourceLessons = SCHOOL_MANUAL_CURRICULUM[manualId as keyof typeof SCHOOL_MANUAL_CURRICULUM];
    const metadata = getSchoolManualMetadata("fr", manualId, {
      title: manualId,
      summary: "Source summary",
    });

    expect(sourceLessons).toHaveLength(codeStarts.length);
    expect(metadata.title).not.toBe(manualId);
    sourceLessons.forEach((source, index) => {
      const localized = getSchoolManualLessonContent("fr", manualId, source.section, source);
      const codeStart = source.material.indexOf(`\n${codeStarts[index]}`);

      expect(localized.title !== source.title || localized.exercise !== source.exercise).toBe(true);
      expect(codeStart).toBeGreaterThan(0);
      expect(localized.material.endsWith(source.material.slice(codeStart))).toBe(true);
    });
  });

  it("falls back to source copy for a language without lesson translations", () => {
    const source = SCHOOL_MANUAL_CURRICULUM.python[0];
    const metadata = { title: "Python", summary: "Source summary" };

    expect(getSchoolManualMetadata("fr", "python", metadata)).toEqual(metadata);
    expect(getSchoolManualLessonContent("fr", "python", source.section, source)).toEqual(source);
  });

  it("falls back to source copy for French manuals not localized yet", () => {
    const source = SCHOOL_MANUAL_CURRICULUM.python[0];
    const metadata = { title: "Python", summary: "Source summary" };

    expect(getSchoolManualMetadata("fr", "python", metadata)).toEqual(metadata);
    expect(getSchoolManualLessonContent("fr", "python", source.section, source)).toEqual(source);
  });

  it.each([
    ["bash", ["#!/usr/bin/env bash", "oggi=$(", "if [[ $#", "percorso=", "servizi=(", "tmp_file=$(", "cat << 'EOF'", "# Estrai IP unici"]],
    ["c", ["#include <stdio.h>", "char nome[50];", "for (int i =", "#include <string.h>", "void scambia", "#include <stdlib.h>", "typedef enum", "FILE *fp"]],
    ["cpp", ["#include <tuple>", "#include <iostream>", "#include <memory>", "#include <vector>", "#include <vector>", "class Forma", "#include <concepts>"]],
    ["csharp", ["decimal prezzo", "string utente", "int temperatura", "List<string>", "public interface", "public record", "var numeri", "public static class", "public async Task"]],
    ["dart", ["const double iva", "(double lat, double lon)", "bool includeAdmin", "double calcolaTotale", "mixin Loggable", "Future<String> scaricaProfilo"]],
    ["elixir", ["{:ok, risultato}", "testo_pulito =", "with {:ok, dati}", "defmodule Matematica", "defmodule Ordine", "pid = spawn", "defmodule Contatore"]],
    ["go", ["package main", "if n :=", "numeri :=", "func dividi", "type Pagabile", "import \"errors\"", "import \"sync\""]],
    ["haskell", ["somma ::", "numeri =", "lunghezzaLista ::", "moltiplicaPer ::", "data Forma", "dividiSicura ::", "main :: IO ()"]],
    ["javascript", ["const PI =", "const utente =", "const codice =", "const frutti =", "const somma =", "const prodotti =", "const user =", "const unici =", "class ContoBancario", "function dividi(", "async function caricaDati", "const lista =", "// math.js"]],
    ["julia", ["x = 5", "voto = 88", "v = [1.0", "config = (host", "area(r::Float64)", "struct Punto{T<:Real}"]],
    ["kotlin", ["const val MAX_TENTATIVI", "val email: String?", "val voto = 28", "fun String.isEmailValida", "data class Config", "data class Prodotto", "val numeri = listOf", "inline fun <reified T>"]],
    ["lua", ["local nome =", "local voto =", "local frutti =", "local function min_max", "local Conto =", "local function rischiosa"]],
    ["perl", ["use v5.38;", "use v5.38;", "use v5.38;", "use v5.38;", "use v5.38;", "use v5.38;"]],
    ["php", ["<?php", "$nome =", "$testo =", "$codice =", "$listino =", "$utenti =", "function calcolaSconto", "trait Timestampable", "enum StatoOrdine", "session_start();", "$dati ="]],
    ["powershell", ["[string]$nome", "$stato =", "Get-Process |", "$lista =", "$codice =", "function Get-PrezzoIvato", "try {", "$dati ="]],
    ["python", ["a =", "importo =", "if (n :=", "s =", "raw =", "punti =", "evento =", "for idx,", "parole =", "record =", "s1, s2 =", "d1 =", "matrice =", "def crea_utente", "from functools import reduce", "from functools import wraps", "class Conto:", "from abc import", "from dataclasses", "class SaldoInsufficienteError", "import json", "import re, asyncio"]],
    ["r", ["voti <-", "df <-", "punti <-", "normalizza <-", "library(dplyr)", "modello <-", "library(ggplot2)"]],
    ["ruby", ["TASSA_IVA =", "eta =", "risposta =", "numeri =", "def esegui_con_log", "module Tracciabile", "def dividi("]],
    ["rust", ["const MAX_PUNTI", "fn calcola_lunghezza", "let numero =", "#[derive(Debug, Clone)]", "enum Messaggio", "fn dividi(", "use std::collections::HashMap;", "use std::sync::mpsc;"]],
    ["scala", ["val linguaggio", "val numero =", "val numeri =", "def applicaTassa", "case class Utente", "trait Formattabile", "import scala.util"]],
    ["solidity", ["// SPDX-License-Identifier: MIT", "enum Stato", "uint256 private tasso", "error NonAutorizzato", "interface IERC20Minimo", "mapping(address => uint256) public saldi"]],
    ["sql", ["CREATE TABLE categorie", "ALTER TABLE prodotti", "INSERT INTO categorie", "SELECT DISTINCT", "SELECT nome,", "SELECT categoria_id", "SELECT p.nome", "SELECT email", "WITH vendite_top", "SELECT nome, categoria_id", "BEGIN;"]],
    ["swift", ["let linguaggio =", "func saluta(", "let punto =", "let stringhe =", "func applicaSconto", "struct Rettangolo", "protocol Descrivibile", "enum ErroreValidazione"]],
    ["java", ["int intero =", "String s1 =", "String giorno =", "int[] numeri", "public class Conto", "interface Pagabile", "public record Punto", "List<String> nomi", "var numeri =", "java.util.Optional<String>", "try (var scanner", "import java.nio.file.*;"]],
    ["typescript", ["let dato:", "const numeri:", "const RUOLI =", "interface Identificabile", "function formatta", "type Esito =", "interface Salvabile", "interface ConLunghezza", "const palette =", "interface Articolo", "type Nullable"]],
    ["css", ["nav > ul li a[href^=\"https\"]", "tr:nth-child(even)", ".badge::before", "/* Specificità", "html {", ".sidebar-layout", ":root {", "*, *::before", ".glass-card", ".troncato", ".navbar {", ".navbar-flex", ".griglia-prodotti", ".thumb {", ".card-hover {", "@keyframes pulse"]],
    ["html", ["<!DOCTYPE html>", "<head>", "<header>", "<main>", "<div class=\"card\">", "<h2>Offerta", "<p>Premi", "<blockquote cite=", "<a href=\"#sezione", "<ol type=", "<table>", "<form action=", "<input type=\"email\"", "<select name=", "<figure>", "<video controls", "<details open>", "<svg width="]],
  ])("localizes every English %s lesson without changing its code", (manualId, codeStarts) => {
    const sourceLessons = SCHOOL_MANUAL_CURRICULUM[manualId as keyof typeof SCHOOL_MANUAL_CURRICULUM];

    expect(sourceLessons).toHaveLength(codeStarts.length);
    sourceLessons.forEach((source, index) => {
      const localized = getSchoolManualLessonContent("en", manualId, source.section, source);
      const codeStart = source.material.indexOf(`\n${codeStarts[index]}`);

      expect(localized.title !== source.title || localized.exercise !== source.exercise).toBe(true);
      expect(codeStart).toBeGreaterThan(0);
      expect(localized.material.endsWith(source.material.slice(codeStart))).toBe(true);
    });
  });

  it("reports source drift instead of silently showing untranslated lesson material", () => {
    expect(() => getSchoolManualLessonContent("en", "assembly", "1.1", {
      title: "title",
      material: "changed source",
      exercise: "exercise",
    })).toThrow("en source text mismatch for assembly section 1.1");
  });
});
