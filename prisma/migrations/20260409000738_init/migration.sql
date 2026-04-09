-- CreateTable
CREATE TABLE "Receita" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "tempoPrepara" INTEGER NOT NULL,
    "custoAproximado" DOUBLE PRECISION NOT NULL,
    "ingredienteId" INTEGER NOT NULL,

    CONSTRAINT "Receita_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Ingrediente" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,

    CONSTRAINT "Ingrediente_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Receita" ADD CONSTRAINT "Receita_ingredienteId_fkey" FOREIGN KEY ("ingredienteId") REFERENCES "Ingrediente"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
