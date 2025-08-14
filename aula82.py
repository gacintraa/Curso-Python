def executa(funcao, *args):
    return funcao(*args)

def soma(x, y):
    return x + y

def cria_multiplicador(multiplicador):
    def multiplica(numero):
        return numero * multiplicador
    return multiplica


# funcao = lambda parametro: parametro # Nao e recomendado fazer assim

# Como criar a funcao soma aqui descrita, atraves da lambda 

print(
    executa(
        lambda x, y: x + y, # Assim cria o mesmo codigo recebe os argumentos e o return
        2, 3
    ),

    executa(soma, 2, 3),
    soma(2, 3)
)

# duplica1 = cria_multiplicador(2)

# Criando um complexo somente pra entendimento
duplica2 = executa(
    lambda m: lambda n: n * m,
    2
)

print(duplica2(2))

# Lambda e pra coisa rapida e facil, nao pra coisas complexas 

# Podemos passar *args tb 
print(
    executa(
        lambda *args: sum(args),
        1, 2, 3, 4, 5, 6
    )
)

