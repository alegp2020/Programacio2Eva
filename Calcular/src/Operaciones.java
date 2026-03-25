public class Operaciones {

    public int tresParametros(int num, int num1, int num2) {
        int mayor = num;
        int menor = num;
        int sumaTotal = num + num1 + num2;

        if (num1 > mayor) {
            mayor = num1;
        }

        if (num2 > mayor) {
            mayor = num2;
        }

        if (num1 < menor) {
            menor = num1;
        }

        if (num2 < menor) {
            menor = num2;
        }

        int resta = sumaTotal - mayor - menor;

        return mayor + menor - resta;
    }
}
