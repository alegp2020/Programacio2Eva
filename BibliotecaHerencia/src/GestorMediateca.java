import java.util.ArrayList;
import java.util.Scanner;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class GestorMediateca {

    private static ArrayList<ItemBiblioteca> catalogo = new ArrayList<>();
    private Scanner sc = new Scanner(System.in);

    public static void main(String[] args) {

        int opcion;
        do{
            System.out.println("MENU");
            System.out.println("1. Mostrar catalago");
            System.out.println("2.Añadir nuevo item");
            System.out.println("3.Modificar titulo");
            System.out.println("4.Prestar item");
            System.out.println("5.Devolver item");
            System.out.println("6.Salir");
            System.out.println("Elija una opcion: ");
            opcion = sc.nextInt();

            switch (opcion){
                case 1:
                    mostrarCatalago();
                    break;
                case 2:
                    anadirNuevoitem();
                    break;
                case 3:
                    modificarTitulo();
                    break;
                case 4:
                    prestaritem();
                    break;
                case 5:
                    devolverItem();
                    break;
                case 6:
                    break;
                default:
                    System.out.println("opcion invalida");
            }
        }while (opcion != 6);
    }

    //mostrar catalago
    private static void mostrarCatalago(){
        if (catalogo.isEmpty()){
            System.out.println("Lista vacia");
        }else{
            for(ItemBiblioteca item: catalogo){
                System.out.println(item.toString());
            }
        }
    }

    //añadir nuevo item
    private static void anadirNuevoitem(){
        System.out.println("tipo de material que se va a registrar:");
        System.out.println(" 1.Libro" );
        System.out.println(" 2.Revista" );
        System.out.println(" 3.DVD" );

        int numero = sc.nextInt();
        switch (numero){
            case 1:
                System.out.println("autor:");
                String autor = sc.nextLine();
                catalogo.add(new Libro(id,titulo,autor));
                break;
            case 2:
                System.out.println("numero de edicion:");
                int edicion = sc.nextInt();
                catalogo.add(new Revista(id,titulo,edicion));
                break;
            case 3:
                System.out.println("Director:");
                String director = sc.nextLine();
                catalogo.add(new DVD(id,titulo,edicion));
                break;
        }



    }
}