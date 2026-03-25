import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Operaciones operar = new Operaciones();

        System.out.print("Introduce el primer número: ");
        int n1 = sc.nextInt();

        System.out.print("Introduce el segundo número: ");
        int n2 = sc.nextInt();

        System.out.print("Introduce el tercer número: ");
        int n3 = sc.nextInt();

        int resultado = operar.tresParametros(n1, n2, n3);

        System.out.println(resultado);
        sc.close();
    }
}